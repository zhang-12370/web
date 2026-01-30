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
						<el-form-item label="出厂编号：" prop="code">
							<el-input
								v-model="form.code"
								placeholder="请输入"
								clearable
							/>
						</el-form-item>
					</el-col>
					<el-col :span="12">
						<el-form-item label="计量器具名称：" prop="name">
							<el-input
								v-model="form.name"
								placeholder="请输入计量器具名称"
								clearable
							/>
						</el-form-item>
					</el-col>
				</el-row>
				<el-row :gutter="30">
					<el-col :span="12">
						<el-form-item label="安装位置：" prop="instationLocation">
							<el-input
								v-model="form.instationLocation"
								placeholder="请输入"
								clearable
							/>
						</el-form-item>
					</el-col>
					<el-col :span="12">
						<el-form-item label="检定单位：" prop="unit">
              <el-input
                  v-model="form.unit"
                  placeholder="请输入检定单位"
                  clearable
              />
						</el-form-item>
					</el-col>
				</el-row>
        <el-row :gutter="30">
          <el-col :span="12">
            <el-form-item label="证书编号：" prop="model">
              <el-input
                  v-model="form.model"
                  placeholder="请输入"
                  clearable
              />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="最新鉴定日期：" prop="mostDate">
              <el-date-picker
                  style="width: 100%"
                  v-model="form.mostDate"
                  value-format="YYYY-MM-DD"
                  format="YYYY-MM-DD"
                  type="date"
                  placeholder="请选择"
                  clearable
              />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="30">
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
          <el-col :span="12">
            <el-form-item label="检定周期：" prop="cycle">
              <el-input
                  v-model="form.cycle"
                  placeholder="请输入检定周期"
                  clearable
              />
            </el-form-item>
          </el-col>
        </el-row>
				<el-row :gutter="30">
					<el-col :span="12">
						<el-form-item label="录入人：" prop="userId">
							<el-select
								v-model="form.userId"
								placeholder="请选择"
								clearable
                filterable
                default-first-option
                :reserve-keyword="false"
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
						<el-form-item label="录入日期：" prop="recordDate">
							<el-date-picker
								style="width: 100%"
								v-model="form.recordDate"
								value-format="YYYY-MM-DD"
                disabled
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
import {ref} from "vue";
import useUserStore from "@/store/modules/user.js";
import {userListNoPageByTenantId} from "@/api/system/user.js";
import {afterSalesServiceAdd, afterSalesServiceUpdate} from "@/api/customerService/index.js";
import {getToken} from "@/utils/auth.js";
import {addMeasuringInstrumentLedger, updateMeasuringInstrumentLedger} from "@/api/equipmentManagement/measurementEquipment.js";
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
    instationLocation: "",
    mostDate:"",
		model: "",
    cycle:"",
		validDate: "",
		nextDate: "",
		userId: "",
		recordDate: "",
    unit:"",
    tempFileIds: []
	},
	rules: {
		code: [{required: true, message: "请输入", trigger: "blur"}],
    name: [{ required: true, message: "请输入", trigger: "blur" }],
		model: [{required: true, message: "请输入", trigger: "blur"}],
		validDate: [{required: true, message: "请输入", trigger: "blur"}],
		nextDate: [{required: true, message: "请选择", trigger: "change"}],
		userId: [{required: true, message: "请选择", trigger: "change"}],
		recordDate: [{required: true, message: "请选择", trigger: "change"}],
    instationLocation: [{required: true, message: "请输入", trigger: "blur"}],
    mostDate: [{required: true, message: "请选择", trigger: "change"}],
    cycle: [{required: true, message: "请选择", trigger: "blur"}],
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
    unit: [{required: true, message: "请输入", trigger: "blur"}],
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
  operationType.value = type;
  dialogFormVisible.value = true;
	fileList.value = []
	form.value.userId = userStore.id;
	form.value.recordDate = getCurrentDate();
	userListNoPageByTenantId().then((res) => {
		userList.value = res.data;
	});
	if (type === "edit") {
		form.value = {...row}
	}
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
    form.value.tempFileIds.push(res.data.tempId)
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
			if (operationType.value === "add") {
        addMeasuringInstrumentLedger(form.value).then(response => {
					proxy.$modal.msgSuccess("新增成功")
          form.value.tempFileIds = []
					closeDia()
				})
			} else {
        updateMeasuringInstrumentLedger(form.value).then(response => {
					proxy.$modal.msgSuccess("修改成功")
          form.value.tempFileIds = []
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