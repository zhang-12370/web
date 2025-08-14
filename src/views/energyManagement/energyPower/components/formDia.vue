<template>
  <div>
    <el-dialog
        v-model="dialogFormVisible"
        title="设备能耗"
        width="70%"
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
						<el-form-item label="设备：" prop="code">
							<el-select
								v-model="form.code"
								placeholder="请选择"
								clearable
								@change="setName"
								:disabled="operationType !== 'add'"
							>
								<el-option
									v-for="item in codeList"
									:key="item.deviceModel"
									:label="item.deviceName"
									:value="item.deviceModel"
								>
									{{item.deviceName + '--' + item.deviceModel}}
								</el-option>
							</el-select>
						</el-form-item>
					</el-col>
					<el-col :span="12">
						<el-form-item label="用电消耗区域：" prop="electricityConsumptionAreaId">
							<el-cascader
								v-model="form.electricityConsumptionAreaId"
								:options="areaList"
								:props="{
									value: 'id',
									label: 'label',
									children: 'children',
									checkStrictly: true,
								}"
								placeholder="请选择区域"
								clearable
								style="width: 100%"
							/>
						</el-form-item>
					</el-col>
				</el-row>
				<el-row :gutter="30">
					<el-col :span="12">
						<el-form-item label="每日限制电量：" prop="everyNum">
							<el-input
								v-model="form.everyNum"
								placeholder="请输入"
								clearable
							/>
						</el-form-item>
					</el-col>
					<el-col :span="12">
						<el-form-item label="额定功率：" prop="powerRating">
							<el-input
								v-model="form.powerRating"
								placeholder="请输入"
								clearable
							/>
						</el-form-item>
					</el-col>
				</el-row>
				<el-row :gutter="30">
					<el-col :span="12">
						<el-form-item label="实际功率：" prop="powerActual">
							<el-input
								v-model="form.powerActual"
								placeholder="请输入"
								clearable
							/>
						</el-form-item>
					</el-col>
					<el-col :span="12">
						<el-form-item label="运行时间：" prop="runDate">
							<el-date-picker
								style="width: 100%"
								v-model="form.runDate"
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
						<el-form-item label="当日用电量：" prop="dayNum">
							<el-input
								v-model="form.dayNum"
								placeholder="请输入"
								clearable
							/>
						</el-form-item>
					</el-col>
				</el-row>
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
import {deviceList, equipmentEnergyAdd, equipmentEnergyUpdate, areaListTree} from "@/api/energyManagement/index.js";
const { proxy } = getCurrentInstance()
const emit = defineEmits(['close'])
const dialogFormVisible = ref(false);
const operationType = ref('')
const userStore = useUserStore();

const data = reactive({
	form: {
		name: "",
		code: "",
		everyNum: "",
		powerRating: "",
		powerActual: "",
		runDate: "",
		dayNum: "",
		electricityConsumptionAreaId: "",
	},
	rules: {
		code: [{ required: true, message: "请选择", trigger: "change" }],
		runDate: [{ required: true, message: "请选择", trigger: "change" }],
		everyNum: [{ required: true, message: "请输入", trigger: "blur" }],
		powerRating: [{ required: true, message: "请输入", trigger: "blur" }],
		powerActual: [{ required: true, message: "请输入", trigger: "blur" }],
		dayNum: [{ required: true, message: "请输入", trigger: "blur" }],
		electricityConsumptionAreaId: [{ required: true, message: "请选择区域", trigger: "change" }],
	},
})
const { form, rules } = toRefs(data);
const codeList = ref([])
const areaList = ref([])

// 打开弹框
const openDialog = (type, row) => {
  operationType.value = type;
  dialogFormVisible.value = true;
	// form.value.maintainer = userStore.nickName;
	// form.value.maintenanceTime = getCurrentDate();
	form.value = {}
	proxy.resetForm("formRef");
	
	// 获取设备列表
	deviceList().then((res) => {
		codeList.value = res.data;
	});
	
	// 获取区域列表
	areaListTree().then((res) => {
		areaList.value = res;
		console.log("areaList", res);
	});
	
	if (type === "edit") {
		form.value = {...row}
		// 编辑时，将单个ID转换为数组格式用于回显
		if (row.electricityConsumptionAreaId) {
			form.value.electricityConsumptionAreaId = [row.electricityConsumptionAreaId];
		}
	}
}
const setName = (code) => {
	const index = codeList.value.findIndex(item => item.deviceModel === code);
	if (index > -1) {
		console.log(codeList)
		form.value.name = codeList.value[index].deviceName;
	}
}
const submitForm = () => {
	proxy.$refs["formRef"].validate(valid => {
		if (valid) {
			// 提交前处理 electricityConsumptionAreaId，取数组的最后一个值
			const submitData = { ...form.value };
			if (Array.isArray(submitData.electricityConsumptionAreaId) && submitData.electricityConsumptionAreaId.length > 0) {
				submitData.electricityConsumptionAreaId = submitData.electricityConsumptionAreaId[submitData.electricityConsumptionAreaId.length - 1];
			}
			
			if (operationType.value === "add") {
				equipmentEnergyAdd(submitData).then(response => {
					proxy.$modal.msgSuccess("新增成功")
					closeDia()
				})
			} else {
				equipmentEnergyUpdate(submitData).then(response => {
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
// 获取当前日期并格式化为 YYYY-MM-DD
function getCurrentDate() {
	const today = new Date();
	const year = today.getFullYear();
	const month = String(today.getMonth() + 1).padStart(2, "0"); // 月份从0开始
	const day = String(today.getDate()).padStart(2, "0");
	return `${year}-${month}-${day}`;
}
defineExpose({
  openDialog,
});
</script>

<style scoped>

</style>