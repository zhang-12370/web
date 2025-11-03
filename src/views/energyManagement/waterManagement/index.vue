<template>
	<div class="app-container">
		<div class="search_form">
			<div>
				<span class="search_title">设备名称：</span>
				<el-input
					v-model="searchForm.deviceName"
					style="width: 240px"
					placeholder="请输入"
					@change="handleQuery"
					clearable
					:prefix-icon="Search"
				/>
				<el-button type="primary" @click="handleQuery" style="margin-left: 10px"
				>搜索</el-button
				>
			</div>
			<div>
				<el-button type="primary" @click="openForm('add')">新增</el-button>
				<el-button type="info" plain icon="Upload" @click="handleImport">导入</el-button>
				<el-button @click="handleOut">导出</el-button>
				<el-button type="danger" plain @click="handleDelete">删除</el-button>
			</div>
		</div>
		<div class="table_list">
			<PIMTable
				rowKey="id"
				:column="tableColumn"
				:tableData="tableData"
				:page="page"
				:isSelection="true"
				@selection-change="handleSelectionChange"
				:tableLoading="tableLoading"
				@pagination="pagination"
			></PIMTable>
		</div>
		<form-dia ref="formDia" @close="handleQuery"></form-dia>
		<el-dialog
			:title="upload.title"
			v-model="upload.open"
			width="400px"
			append-to-body
			@close="handleDialogClose"
		>
			<el-upload
				ref="uploadRef"
				:limit="1"
				accept=".xlsx, .xls"
				:headers="upload.headers"
				:action="upload.url"
				:disabled="upload.isUploading"
				:before-upload="upload.beforeUpload"
				:on-progress="upload.onProgress"
				:on-success="upload.onSuccess"
				:on-error="upload.onError"
				:on-change="upload.onChange"
				:auto-upload="false"
				drag
			>
				<el-icon class="el-icon--upload"><upload-filled /></el-icon>
				<div class="el-upload__text">将文件拖到此处，或<em>点击上传</em></div>
				<template #tip>
					<div class="el-upload__tip text-center">
						<span>仅允许导入xls、xlsx格式文件。</span>
						<el-link
							type="primary"
							:underline="false"
							style="font-size: 12px; vertical-align: baseline"
							@click="importTemplate"
							>下载模板</el-link
						>
					</div>
				</template>
			</el-upload>
			<template #footer>
				<div class="dialog-footer">
					<el-button type="primary" @click="submitFileForm">确 定</el-button>
					<el-button @click="upload.open = false">取 消</el-button>
				</div>
			</template>
		</el-dialog>
	</div>
</template>

<script setup>
import {Search} from "@element-plus/icons-vue";
import {onMounted, ref, reactive, nextTick, getCurrentInstance} from "vue";
import FormDia from "@/views/energyManagement/waterManagement/components/formDia.vue";
import {ElMessageBox} from "element-plus";
import {getToken} from "@/utils/auth.js";
import {waterEquipmentDelete, waterEquipmentListPage} from "@/api/energyManagement/waterManagement.js";
const { proxy } = getCurrentInstance();

const data = reactive({
	searchForm: {
		name: "",
	},
});
const { searchForm } = toRefs(data);

const selectedRows = ref([]);
const tableColumn = ref([
	{
		label: "设备名称",
		prop: "deviceName",
		width: 200,
	},
	{
		label: "规格型号",
		prop: "deviceModel",
		width: 200,
	},
	{
		label: "额定流量",
		prop: "ratedRate",
	},
	{
		label: "实际流量",
		prop: "actualTraffic",
	},
	{
		label: "运行时间",
		prop: "runTime",
		width:150
	},
	{
		label: "当日用水量",
		prop: "waterDay",
		width: 150,
	},
	{
		label: "每日限制水量",
		prop: "waterDayLimit",
		width:220
	},
	{
		label: "水费单价",
		prop: "waterPrice",
		width: 120,
	},
	{
		dataType: "action",
		label: "操作",
		align: "center",
		fixed: 'right',
		operation: [
			{
				name: "编辑",
				type: "text",
				clickFun: (row) => {
					openForm("edit", row);
				},
			},
		],
	},
]);
const tableData = ref([]);
const tableLoading = ref(false);
const page = reactive({
	current: 1,
	size: 100,
	total: 0,
});
// 表格选择数据
const handleSelectionChange = (selection) => {
	selectedRows.value = selection;
};
const formDia = ref()
const upload = reactive({
	// 是否显示弹出层（客户导入）
	open: false,
	// 弹出层标题（客户导入）
	title: "",
	// 是否禁用上传
	isUploading: false,
	// 设置上传的请求头部
	headers: { Authorization: "Bearer " + getToken() },
	// 上传的地址
	url: import.meta.env.VITE_APP_BASE_API + "/waterRecord/importData",
	// 文件上传前的回调
	beforeUpload: (file) => {
		console.log('文件即将上传', file);
		// 可以在此处做文件类型或大小校验
		const isValid = file.type === 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' || file.name.endsWith('.xlsx') || file.name.endsWith('.xls');
		if (!isValid) {
			proxy.$modal.msgError("只能上传 Excel 文件");
		}
		return isValid;
	},
	// 文件状态改变时的回调
	onChange: (file, fileList) => {
		console.log('文件状态改变', file, fileList);
	},
	// 文件上传成功时的回调
	onSuccess: (response, file, fileList) => {
		console.log('上传成功', response, file, fileList);
		if(response.code === 200){
			proxy.$modal.msgSuccess("文件上传成功");
		}else if(response.code === 500){
			proxy.$modal.msgError(response.msg);
		}else{
			proxy.$modal.msgError("文件上传失败");
		}
		upload.open = false;
		getList();
	},
	// 文件上传失败时的回调
	onError: (error, file, fileList) => {
		console.log('上传失败', error, file, fileList);
		proxy.$modal.msgError("文件上传失败");
		upload.open = false;
	},
	// 文件上传进度改变时的回调
	onProgress: (event, file, fileList) => {
		console.log('上传进度', event, file, fileList);
		upload.isUploading = true;
	},
});

// 查询列表
/** 搜索按钮操作 */
const handleQuery = () => {
	page.current = 1;
	getList();
};
const pagination = (obj) => {
	page.current = obj.page;
	page.size = obj.limit;
	getList();
};

const getList = () => {
	tableLoading.value = true;
	waterEquipmentListPage({ ...searchForm.value, ...page }).then((res) => {
		tableLoading.value = false;
		tableData.value = res.data.records;
		page.total = res.data.total;
	}).catch(() => {
		tableLoading.value = false;
	})
};

// 打开弹框
const openForm = (type, row) => {
	nextTick(() => {
		formDia.value?.openDialog(type, row)
	})
};

/** 导入按钮操作 */
function handleImport() {
	upload.title = "用水设备";
	upload.open = true;
	// 清空上次上传的文件列表
	nextTick(() => {
		proxy.$refs["uploadRef"]?.clearFiles();
	});
}
function importTemplate() {
	proxy.download(
		"/waterRecord/export",
		{},
		'用水设备导入模版.xlsx'
	);
}
/** 提交上传文件 */
function submitFileForm() {
	proxy.$refs["uploadRef"].submit();
}

/** 弹框关闭时清空文件列表 */
function handleDialogClose() {
	nextTick(() => {
		proxy.$refs["uploadRef"]?.clearFiles();
	});
}

const handleDelete = () => {
	let ids = [];
	if (selectedRows.value.length > 0) {
		ids = selectedRows.value.map((item) => item.id);
	} else {
		proxy.$modal.msgWarning("请选择数据");
		return;
	}
	ElMessageBox.confirm("选中的内容将被删除，是否确认删除？", "删除提示", {
		confirmButtonText: "确认",
		cancelButtonText: "取消",
		type: "warning",
	})
		.then(() => {
			tableLoading.value = true;
			waterEquipmentDelete(ids)
				.then((res) => {
					proxy.$modal.msgSuccess("删除成功");
					getList();
				})
				.finally(() => {
					tableLoading.value = false;
				});
		})
		.catch(() => {
			proxy.$modal.msg("已取消");
		});
};

// 导出
const handleOut = () => {
	ElMessageBox.confirm("选中的内容将被导出，是否确认导出？", "导出", {
		confirmButtonText: "确认",
		cancelButtonText: "取消",
		type: "warning",
	})
		.then(() => {
			proxy.download("/waterRecord/export", {}, "用水管理.xlsx");
		})
		.catch(() => {
			proxy.$modal.msg("已取消");
		});
};

onMounted(() => {
	getList();
});
</script>

<style scoped>

</style>
