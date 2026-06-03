import { useRandomString } from '@flypeng/tool/browser';
import Mock from 'mockjs';
import { MockMethod } from 'vite-plugin-mock';

const random = Mock.Random;

const MOCK_RECORD_COUNT = 86;

const generateBaseTableData = (count: number) => {
  const baseTableList = [];
  for (let i = 0; i < count; i++) {
    const item = {
      id: `${i}_${useRandomString(8)}`,
      name: random.cname(),
      birthday: random.date(),
      address: random.county(true),
      postalCode: random.zip(),
      sex: random.boolean() ? '男' : '女',
    };
    baseTableList.push(item);
  }

  return baseTableList;
};

const allTableData = generateBaseTableData(MOCK_RECORD_COUNT);

function getBaseTableData(page: number, size: number) {
  const start = (page - 1) * size;
  const list = allTableData.slice(start, start + size);
  return {
    statusCode: 200,
    statusText: '获取基础表格数据成功!',
    data: {
      total: allTableData.length,
      list,
    },
  };
}

export default [
  {
    url: '/api/feature/table',
    method: 'post',
    response: ({ body }: { body: any }) => {
      const { page, size } = body;
      return getBaseTableData(page, size);
    },
  },
] as MockMethod[];
