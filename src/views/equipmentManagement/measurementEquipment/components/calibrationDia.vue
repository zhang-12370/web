<template>
	<div>
		<el-dialog
			v-model="dialogFormVisible"
			title="计量器具"
			width="50%"
			draggable
			@close="closeDia"
		>
			<el-form
				:model="form"
				label-width="140px"
				label-position="top"
				:rules="rules"
				ref="formRef"
			>
				<el-row :gutter="30">
					<el-col :span="12">
						<el-form-item label="计量器具编号：" prop="customerName">
							<el-input
								v-model="form.code"
								placeholder="请输入"
								clearable
								disabled
							/>
						</el-form-item>
					</el-col>
					<el-col :span="12">
						<el-form-item label="计量器具名称：" prop="proDesc">
							<el-input
								v-model="form.name"
								placeholder="请输入"
								clearable
								disabled
							/>
						</el-form-item>
					</el-col>
				</el-row>
				<el-row :gutter="30">
					<el-col :span="12">
						<el-form-item label="检定日期：" prop="recordDate">
							<el-date-picker
								style="width: 100%"
								v-model="form.recordDate"
								value-format="YYYY-MM-DD"
								format="YYYY-MM-DD"
								type="date"
								placeholder="请选择"
								clearable
							/>
						</el-form-item>
					</el-col>
					<el-col :span="12">
						<el-form-item label="有效日期(天)：" prop="valid">
							<el-input
								v-model="form.valid"
								type="number"
								placeholder="请输入有效期天数"
								clearable
								:min="1"
								@input="handleValidInput"
							>
								<template #append>日</template>
							</el-input>
						</el-form-item>
					</el-col>
				</el-row>
				<el-row :gutter="30">
					<el-col :span="12">
						<el-form-item label="录入人：" prop="userId">
							<el-select
								v-model="form.userId"
								placeholder="请选择"
                filterable
                default-first-option
                :reserve-keyword="false"
								clearable
							>
								<el-option
									v-for="item in userList"
									:key="item.userId"
									:label="item.nickName"
									:value="item.userId"
								></el-option>
							</el-select>
						</el-form-item>
					</el-col>
					<el-col :span="12">
						<el-form-item label="录入日期：" prop="entryDate">
							<el-date-picker
								style="width: 100%"
								v-model="form.entryDate"
								value-format="YYYY-MM-DD"
								format="YYYY-MM-DD"
								type="date"
								placeholder="请选择"
								clearable
							/>
						</el-form-item>
					</el-col>
				</el-row>
<!--				<el-row :gutter="30">-->
<!--					<el-col :span="24">-->
<!--						<el-form-item label="附件材料：" prop="remark">-->
<!--							<el-upload v-model:file-list="fileList" :action="upload.url" multiple ref="fileUpload" auto-upload-->
<!--												 :headers="upload.headers" :before-upload="handleBeforeUpload" :on-error="handleUploadError"-->
<!--												 :on-success="handleUploadSuccess" :on-remove="handleRemove">-->
<!--								<el-button type="primary" v-if="operationType !== 'view'">上传</el-button>-->
<!--								<template #tip v-if="operationType !== 'view'">-->
<!--									<div class="el-upload__tip">-->
<!--										文件格式支持-->
<!--										doc，docx，xls，xlsx，ppt，pptx，pdf，txt，xml，jpg，jpeg，png，gif，bmp，rar，zip，7z-->
<!--									</div>-->
<!--								</template>-->
<!--							</el-upload>-->
<!--						</el-form-item>-->
<!--					</el-col>-->
<!--				</el-row>-->
			</el-form>
			<template #footer>
				<div class="dialog-footer">
					<el-button type="primary" @click="submitForm">确认</el-button>
					<el-button @click="closeDia">取消</el-button>
				</div>
			</template>
		</el-dialog>
	</div>
</template>

<script setup>
import {ref, reactive, toRefs, getCurrentInstance} from "vue";
import useUserStore from "@/store/modules/user.js";
import {userListNoPageByTenantId} from "@/api/system/user.js";
import {afterSalesServiceAdd, afterSalesServiceUpdate} from "@/api/customerService/index.js";
import {getToken} from "@/utils/auth.js";
import {ledgerRecordUpdate, ledgerRecordVerifying} from "@/api/equipmentManagement/calibration.js";
import {delLedgerFile} from "@/api/salesManagement/salesLedger.js";
import { getCurrentDate } from "@/utils/index.js";
const { proxy } = getCurrentInstance()
const emit = defineEmits(['close'])
const dialogFormVisible = ref(false);
const operationType = ref('')
const userStore = useUserStore();

const data = reactive({
	form: {
		code: "",
		name: "",
		valid: "",
		recordDate: "",
		userId: "",
		entryDate: "",
    tempFileIds: []
	},
	rules: {
		code: [{required: true, message: "请输入", trigger: "blur"}],
		name: [{required: true, message: "请输入", trigger: "blur"}],
		valid: [
			{required: true, message: "请输入", trigger: "blur"},
			{
				validator: (rule, value, callback) => {
					if (value === '' || value === null || value === undefined) {
						callback();
						return;
					}
					const numValue = Number(value);
					if (isNaN(numValue)) {
						callback(new Error('请输入有效的数字'));
						return;
					}
					if (numValue <= 0) {
						callback(new Error('只能输入正数'));
						return;
					}
					if (!Number.isInteger(numValue)) {
						callback(new Error('请输入整数'));
						return;
					}
					callback();
				},
				trigger: 'blur'
			}
		],
		recordDate: [{required: true, message: "请选择", trigger: "change"}],
		userId: [{required: true, message: "请选择", trigger: "change"}],
		entryDate: [{required: true, message: "请选择", trigger: "change"}],
	}
})
const { form, rules } = toRefs(data);
const userList = ref([])
const fileList = ref([]);
const upload = reactive({
	// 上传的地址
	url: import.meta.env.VITE_APP_BASE_API + "/file/upload",
	// 设置上传的请求头部
	headers: { Authorization: "Bearer " + getToken() },
});

// 打开弹框
const openDialog = (type, row) => {
  console.log(row)
	operationType.value = type;
	dialogFormVisible.value = true;
	userListNoPageByTenantId().then((res) => {
		userList.value = res.data;
	});
  fileList.value = []
	if(type !== "add"){
	  form.value.tempFileIds = [];
  }
	if (type === "edit") {
		form.value.valid = row.valid;
		form.value.recordDate = row.recordDate;
    fileList.value = row.commonFiles;
	}
	if(type === "add"){
    fileList.value = row.commonFiles;
  }
	if(type === "verifying"){
		form.value.valid = row.valid;
		form.value.recordDate = row.mostDate;
	}

	form.value.id = row.id;
	form.value.code = row.code;
	form.value.name = row.name;
	form.value.userId = userStore.id;
	form.value.entryDate = getCurrentDate();
}

// 上传前校检
function handleBeforeUpload(file) {
	proxy.$modal.loading("正在上传文件，请稍候...");
	return true;
}
// 上传失败
function handleUploadError(err) {
	proxy.$modal.msgError("上传文件失败");
	proxy.$modal.closeLoading();
}
// 上传成功回调
function handleUploadSuccess(res, file, uploadFiles) {
	proxy.$modal.closeLoading();
	if (res.code === 200) {
		file.tempId = res.data.tempId;
		form.value.tempFileIds.push(file.tempId);
		proxy.$modal.msgSuccess("上传成功");
	} else {
		proxy.$modal.msgError(res.msg);
		proxy.$refs.fileUpload.handleRemove(file);
	}
}
// 移除文件
function handleRemove(file) {
	if (operationType.value === "edit") {
		let ids = [];
		ids.push(file.id);
		delLedgerFile(ids).then((res) => {
			proxy.$modal.msgSuccess("删除成功");
		});
	}
}

// 处理有效日期输入，只允许正整数
const handleValidInput = (value) => {
	if (value === '' || value === null || value === undefined) {
		form.value.valid = '';
		return;
	}
	// 转换为字符串并移除所有非数字字符（包括负号、小数点等）
	const numStr = String(value).replace(/[^0-9]/g, '');
	if (numStr === '') {
		form.value.valid = '';
		return;
	}
	const numValue = parseInt(numStr, 10);
	// 确保是正整数（大于0）
	if (numValue > 0 && !isNaN(numValue)) {
		form.value.valid = numValue;
	} else {
		form.value.valid = '';
	}
}

const submitForm = () => {
	proxy.$refs["formRef"].validate(valid => {
		if (valid) {
			if (operationType.value === "verifying") {
				ledgerRecordVerifying(form.value).then(response => {
					proxy.$modal.msgSuccess("检定校准成功")
					closeDia()
				})
			} else {
				ledgerRecordUpdate(form.value).then(response => {
					proxy.$modal.msgSuccess("修改成功")
					closeDia()
				})
			}
		}
	})
}
// 关闭弹框
const closeDia = () => {
	proxy.resetForm("formRef");
	dialogFormVisible.value = false;
	emit('close')
};
defineExpose({
	openDialog,
});
</script>

<style scoped>

</style>