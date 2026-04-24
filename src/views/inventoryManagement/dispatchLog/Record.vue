<template>
	<div class="app-container">
		<div class="search_form">
			<div>
				<span class="search_title ml10">出库日期：</span>
				<el-date-picker
					v-model="searchForm.timeStr"
					type="date"
					placeholder="请选择日期"
					value-format="YYYY-MM-DD"
					format="YYYY-MM-DD"
					clearable
					@change="handleQuery"
				/>
        <span class="search_title ml10">来源：</span>
        <el-select v-model="searchForm.recordType"
                   style="width: 240px"
                   placeholder="请选择"
                   clearable>
          <el-option v-for="item in stockRecordTypeOptions"
                     :key="item.value"
                     :label="item.label"
                     :value="item.value"/>
        </el-select>
				<el-button type="primary" @click="handleQuery" style="margin-left: 10px"
				>搜索</el-button
				>
			</div>
			<div>
				<el-button @click="handleOut">导出</el-button>
				<el-button type="danger" plain @click="handleDelete">删除</el-button>
				<el-button type="primary" plain @click="handlePrint">打印</el-button>
			</div>
		</div>
		<div class="table_list">
			<el-table
				:data="tableData"
				border
				v-loading="tableLoading"
				@selection-change="handleSelectionChange"
				:expand-row-keys="expandedRowKeys"
				:row-key="(row) => row.id"
				style="width: 100%"
				height="calc(100vh - 18.5em)"
			>
				<el-table-column align="center" type="selection" width="55" />
				<el-table-column align="center" label="序号" type="index" width="60" />
        <el-table-column
            label="出库批次"
            prop="outboundBatches"
            min-width="100"
            show-overflow-tooltip
        />
				<el-table-column
					label="出库日期"
					prop="createTime"
					show-overflow-tooltip
				/>
				<el-table-column
					label="产品大类"
					prop="productName"
					show-overflow-tooltip
				/>
				<el-table-column
					label="规格型号"
					prop="model"
					show-overflow-tooltip
				/>
        <el-table-column
					label="料号"
					prop="materialCode"
					show-overflow-tooltip
				/>
				<el-table-column
					label="单位"
					prop="unit"
					show-overflow-tooltip
				/>
				<el-table-column
					label="出库数量"
					prop="stockOutNum"
					show-overflow-tooltip
				/>
				<el-table-column
					label="出库人"
					prop="createBy"
					show-overflow-tooltip
				/>
        <el-table-column label="来源"
                         prop="recordType"
                         show-overflow-tooltip>
          <template #default="scope">
            {{ getRecordType(scope.row.recordType) }}
          </template>
        </el-table-column>
			</el-table>
			<pagination
				v-show="total > 0"
				:total="total"
				layout="total, sizes, prev, pager, next, jumper"
				:page="page.current"
				:limit="page.size"
				@pagination="paginationChange"
			/>
		</div>
	</div>
</template>

<script setup>
import pagination from "@/components/PIMTable/Pagination.vue";
import { ref } from "vue";
import { ElMessageBox } from "element-plus";
import useUserStore from "@/store/modules/user";
import { getCurrentDate } from "@/utils/index.js";
import {
	getStockOutPage,
	delStockOut,
} from "@/api/inventoryManagement/stockOut.js";
import {
  findAllQualifiedStockOutRecordTypeOptions, findAllUnQualifiedStockOutRecordTypeOptions,
} from "@/api/basicData/enum.js";

const userStore = useUserStore();
const { proxy } = getCurrentInstance();
const tableData = ref([]);
const selectedRows = ref([]);
const tableLoading = ref(false);
// 来源类型选项
const stockRecordTypeOptions = ref([]);
const page = reactive({
	current: 1,
	size: 100,
});
const total = ref(0);

const props = defineProps({
  type: {
    type: String,
    required: true,
    default: '0'
  },

  productId: {
    type: Number,
    required: true,
    default: 0
  }
})

// 打印相关
const printPreviewVisible = ref(false);
const printData = ref([]);

// 用户信息表单弹框数据
const data = reactive({
	searchForm: {
		supplierName: "",
		timeStr: "",
    recordType: "",
	}
});
const { searchForm } = toRefs(data);

// 查询列表
/** 搜索按钮操作 */
const handleQuery = () => {
	page.current = 1;
	getList();
};
const paginationChange = (obj) => {
	page.current = obj.page;
	page.size = obj.limit;
	getList();
};
const getList = () => {
	tableLoading.value = true;
	getStockOutPage({ ...searchForm.value, ...page, topParentProductId: props.productId })
		.then((res) => {
			tableLoading.value = false;
			tableData.value = res.data.records;
			tableData.value.map((item) => {
				item.children = [];
			});
			total.value = res.data.total;
		})
		.catch(() => {
			tableLoading.value = false;
		});
};

const getRecordType = (recordType) => {
  return stockRecordTypeOptions.value.find(item => item.value === recordType)?.label || ''
}

// 获取来源类型选项
const fetchStockRecordTypeOptions = () => {
  if (props.type === '0') {
    findAllQualifiedStockOutRecordTypeOptions()
        .then(res => {
          stockRecordTypeOptions.value = res.data;
        })
  }
  findAllUnQualifiedStockOutRecordTypeOptions()
      .then(res => {
        stockRecordTypeOptions.value.push(...res.data);
      })
}

// 表格选择数据
const handleSelectionChange = (selection) => {
	// 过滤掉子数据
	selectedRows.value = selection.filter((item) => item.id);
	console.log("selection", selectedRows.value);
};
const expandedRowKeys = ref([]);

// 导出
const handleOut = () => {
	ElMessageBox.confirm("是否确认导出？", "导出", {
		confirmButtonText: "确认",
		cancelButtonText: "取消",
		type: "warning",
	})
		.then(() => {
			proxy.download("/stockOutRecord/exportStockOutRecord", {topParentProductId: props.productId}, "出库台账.xlsx");
		})
		.catch(() => {
			proxy.$modal.msg("已取消");
		});
};

// 删除
const handleDelete = () => {
	let ids = [];
	if (selectedRows.value.length > 0) {
		ids = selectedRows.value.map((item) => item.id);
	} else {
		proxy.$modal.msgWarning("请选择数据");
		return;
	}
	ElMessageBox.confirm("选中的内容将被删除，是否确认删除？", "导出", {
		confirmButtonText: "确认",
		cancelButtonText: "取消",
		type: "warning",
	})
		.then(() => {
			delStockOut(ids).then((res) => {
				proxy.$modal.msgSuccess("删除成功");
				getList();
			});
		})
		.catch(() => {
			proxy.$modal.msg("已取消");
		});
};

// 打印功能
const handlePrint = () => {
	if (selectedRows.value.length === 0) {
		proxy.$modal.msgWarning("请选择要打印的数据");
		return;
	}
	printData.value = [...selectedRows.value];
	console.log('打印数据:', printData.value);
	printPreviewVisible.value = true;
};

// 执行打印
const executePrint = () => {
	console.log('开始执行打印，数据条数:', printData.value.length);
	console.log('打印数据:', printData.value);
	
	// 创建一个新的打印窗口
	const printWindow = window.open('', '_blank', 'width=800,height=600');
	
	// 构建打印内容
	let printContent = `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="UTF-8">
      <title>打印预览</title>
      <style>
        body {
          margin: 0;
          padding: 0;
          font-family: "SimSun", serif;
          background: white;
        }
                                                     .print-page {
            width: 200mm;
            height: 75mm;
            padding: 10mm;
            padding-left: 20mm;
            background: white;
            box-sizing: border-box;
            page-break-after: always;
            page-break-inside: avoid;
          }
         .print-page:last-child {
           page-break-after: avoid;
         }
        .delivery-note {
          width: 100%;
          height: 100%;
          font-size: 12px;
          line-height: 1.2;
          display: flex;
          flex-direction: column;
          color: #000;
        }
        .header {
          text-align: center;
          margin-bottom: 8px;
        }
        .company-name {
          font-size: 18px;
          font-weight: bold;
          margin-bottom: 4px;
        }
        .document-title {
          font-size: 16px;
          font-weight: bold;
        }
        .info-section {
          margin-bottom: 8px;
          display: flex;
          justify-content: space-between;
          align-items: center;
        }
        .info-row {
          line-height: 20px;
        }
        .label {
          font-weight: bold;
          width: 60px;
          font-size: 12px;
        }
        .value {
          margin-right: 20px;
          min-width: 80px;
          font-size: 12px;
        }
                 .table-section {
                 margin-bottom: 40px;
          //  flex: 0.6;
         }
        .product-table {
          width: 100%;
          border-collapse: collapse;
          border: 1px solid #000;
        }
                 .product-table th, .product-table td {
           border: 1px solid #000;
           padding: 6px;
           text-align: center;
           font-size: 12px;
           line-height: 1.4;
         }
        .product-table th {
          font-weight: bold;
        }
        .total-value {
          font-weight: bold;
        }
        .footer-section {
          margin-top: auto;
        }
        .footer-row {
          display: flex;
          margin-bottom: 3px;
          line-height: 22px;
          justify-content: space-between;
        }
        .footer-item {
          display: flex;
          margin-right: 20px;
        }
        .footer-item .label {
          font-weight: bold;
          width: 80px;
          font-size: 12px;
        }
        .footer-item .value {
          min-width: 80px;
          font-size: 12px;
        }
        .address-item .address-value {
          min-width: 200px;
        }
        @media print {
          body {
            margin: 0;
            padding: 0;
          }
                     .print-page {
             margin: 0;
             padding: 10mm;
             /* padding-left: 20mm; */
             page-break-inside: avoid;
             page-break-after: always;
           }
           .print-page:last-child {
             page-break-after: avoid;
           }
        }
      </style>
    </head>
    <body>
  `;
	
	// 为每条数据生成打印页面
	printData.value.forEach((item, index) => {
		printContent += `
      <div class="print-page">
        <div class="delivery-note">
          <div class="header">
            <div class="company-name">湖南鹏创电子有限公司</div>
            <div class="document-title">零售发货单</div>
          </div>
          
          <div class="info-section">
            <div class="info-row">
              <div>
                <span class="label">发货日期：</span>
                <span class="value">${formatDate(item.createTime)}</span>
              </div>
              <div>
                <span class="label">客户名称：</span>
                <span class="value">${item.supplierName || '张爱有'}</span>
              </div>
            </div>
            <div class="info-row">
              <span class="label">单号：</span>
              <span class="value">${item.code || ''}</span>
            </div>
          </div>

          <div class="table-section">
            <table class="product-table">
              <thead>
                <tr>
                  <th>产品名称</th>
                  <th>规格型号</th>
                  <th>料号</th>
                  <th>单位</th>
                  <th>单价</th>
                  <th>零售数量</th>
                  <th>零售金额</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>${item.productName || '砂灰砖'}</td>
                  <td>${item.model || '标准'}</td>
                  <td>${item.materialCode || ''}</td>
                  <td>${item.unit || '块'}</td>
                  <td>${item.taxInclusiveUnitPrice || '0'}</td>
                  <td>${item.inboundNum || '2000'}</td>
                  <td>${item.taxInclusiveTotalPrice || '0'}</td>
                </tr>
              </tbody>
              <tfoot>
                <tr>
                  <td class="label">合计</td>
                  <td class="total-value"></td>
                  <td class="total-value"></td>
                  <td class="total-value"></td>
                  <td class="total-value">${item.inboundNum || '2000'}</td>
                  <td class="total-value">${item.taxInclusiveTotalPrice || '0'}</td>
                </tr>
              </tfoot>
            </table>
          </div>

          <div class="footer-section">
            <div class="footer-row">
              <div class="footer-item">
                <span class="label">收货电话：</span>
                <span class="value"></span>
              </div>
              <div class="footer-item">
                <span class="label">收货人：</span>
                <span class="value"></span>
              </div>
              <div class="footer-item address-item">
                <span class="label">收货地址：</span>
                <span class="value address-value"></span>
              </div>
            </div>
            <div class="footer-row">
              <div class="footer-item">
                <span class="label">操作员：</span>
                <span class="value">${userStore.nickName || '撕开前'}</span>
              </div>
              <div class="footer-item">
                <span class="label">打印日期：</span>
                <span class="value">${formatDateTime(new Date())}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;
	});
	
	printContent += `
    </body>
    </html>
  `;
	
	// 写入内容到新窗口
	printWindow.document.write(printContent);
	printWindow.document.close();
	
	// 等待内容加载完成后打印
	printWindow.onload = () => {
		setTimeout(() => {
			printWindow.print();
			printWindow.close();
			printPreviewVisible.value = false;
		}, 500);
	};
};



// 格式化日期
const formatDate = (dateString) => {
	if (!dateString) return getCurrentDate();
	const date = new Date(dateString);
	const year = date.getFullYear();
	const month = String(date.getMonth() + 1).padStart(2, "0");
	const day = String(date.getDate()).padStart(2, "0");
	return `${year}/${month}/${day}`;
};

// 格式化日期时间
const formatDateTime = (date) => {
	const year = date.getFullYear();
	const month = String(date.getMonth() + 1).padStart(2, "0");
	const day = String(date.getDate()).padStart(2, "0");
	const hours = String(date.getHours()).padStart(2, "0");
	const minutes = String(date.getMinutes()).padStart(2, "0");
	const seconds = String(date.getSeconds()).padStart(2, "0");
	return `${year}/${month}/${day} ${hours}:${minutes}:${seconds}`;
};
onMounted(() => {
	getList();
  fetchStockRecordTypeOptions();
});
</script>

<style scoped lang="scss">
.print-preview-dialog {
	.el-dialog__body {
		padding: 0;
		max-height: 80vh;
		overflow-y: auto;
	}
}

.print-preview-container {
	.print-preview-header {
		padding: 15px;
		border-bottom: 1px solid #e4e7ed;
		text-align: center;
		
		.el-button {
			margin: 0 10px;
		}
	}
	
	.print-preview-content {
		padding: 20px;
		background-color: #f5f5f5;
		min-height: 400px;
	}
}

.print-page {
	width: 220mm;
	height: 90mm;
	padding: 10mm;
	margin: 0 auto;
	background: white;
	box-shadow: 0 0 10px rgba(0, 0, 0, 0.1);
	margin-bottom: 10px;
	box-sizing: border-box;
}

.delivery-note {
	width: 100%;
	height: 100%;
	font-family: "SimSun", serif;
	font-size: 10px;
	line-height: 1.2;
	display: flex;
	flex-direction: column;
}

.header {
	text-align: center;
	margin-bottom: 8px;
	
	.company-name {
		font-size: 18px;
		font-weight: bold;
		margin-bottom: 4px;
	}
	
	.document-title {
		font-size: 16px;
		font-weight: bold;
	}
}

.info-section {
	margin-bottom: 8px;
	display: flex;
	justify-content: space-between;
	align-items: center;
	
	.info-row {
		line-height: 20px;
		
		.label {
			font-weight: bold;
			width: 60px;
			font-size: 14px;
		}
		
		.value {
			margin-right: 20px;
			min-width: 80px;
			font-size: 14px;
		}
	}
}

.table-section {
	margin-bottom: 4px;
	flex: 1;
	
	.product-table {
		width: 100%;
		border-collapse: collapse;
		border: 1px solid #000;
		
		th, td {
			border: 1px solid #000;
			padding: 6px;
			text-align: center;
			font-size: 14px;
			line-height: 1.4;
		}
		
		th {
			font-weight: bold;
		}
		
		.total-label {
			text-align: right;
			font-weight: bold;
		}
		
		.total-value {
			font-weight: bold;
		}
	}
}

.footer-section {
	.footer-row {
		display: flex;
		margin-bottom: 3px;
		line-height: 20px;
		justify-content: space-between;
		
		.footer-item {
			display: flex;
			margin-right: 20px;
			
			.label {
				font-weight: bold;
				width: 80px;
				font-size: 14px;
			}
			
			.value {
				min-width: 80px;
				font-size: 14px;
			}
			
			&.address-item {
				.address-value {
					min-width: 200px;
				}
			}
		}
	}
}

@media print {
	.app-container {
		display: none;
	}
	
	.print-page {
		box-shadow: none;
		margin: 0;
		padding: 10mm;
		padding-left: 20mm;
		page-break-inside: avoid;
		page-break-after: always;
	}
	.print-page:last-child {
		page-break-after: avoid;
	}
}
</style>
