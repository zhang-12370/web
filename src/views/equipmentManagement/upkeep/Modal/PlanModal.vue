<template>
  <el-dialog
    v-model="visible"
    :title="modalOptions.title"
    width="30%"
		draggable
    @close="close"
  >
    <PlanForm ref="planFormRef" :id="id"></PlanForm>
    <template #footer>
			<el-button type="primary" @click="sendForm" :loading="loading">
				{{ modalOptions.confirmText }}
			</el-button>
      <el-button @click="closeModal">{{ modalOptions.cancelText }}</el-button>
    </template>
  </el-dialog>
</template>

<script setup>
import { useModal } from "@/hooks/useModal";
import PlanForm from "../Form/PlanForm";
import {
  addUpkeep,
  editUpkeep,
  getUpkeepById,
} from "@/api/equipmentManagement/upkeep";
import { ElMessage } from "element-plus";

defineOptions({
  name: "设备保养新增计划",
});

const emits = defineEmits(["ok"]);
const planFormRef = ref();
const {
  id,
  visible,
  loading,
  openModal,
  modalOptions,
  handleConfirm,
  closeModal,
} = useModal({ title: "设备保养计划" });

const openEdit = async (id) => {
  const { data } = await getUpkeepById(id);
  openModal(id);
  await nextTick();
  await planFormRef.value.setForm(data);
};

const sendForm = async () => {
  loading.value = true;
  const form = await planFormRef.value.getForm();
  const { code } = id.value
    ? await editUpkeep({ id: unref(id), ...form })
    : await addUpkeep(form);
  if (code == 200) {
    ElMessage.success(`${id ? "编辑" : "新增"}计划成功`);
    closeModal();
    emits("ok");
  }
  loading.value = false;
};

const close = () => {
  planFormRef.value.resetForm();
  closeModal();
};

defineExpose({
  openModal,
  openEdit,
});
</script>

<style lang="scss" scoped></style>
