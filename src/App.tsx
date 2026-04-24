import React from 'react';
import { Tabs } from 'antd';
import type { TabsProps } from 'antd';
import Lesson01 from './Lesson01';
import Lesson02 from './Lesson02';
import Lesson03 from './Lesson03';

const onChange = (key: string) => {
  console.log(key);
};

const items: TabsProps['items'] = [
  {
    key: '1',
    label: 'Lesson01',
    children: <Lesson01/>,
  },
  {
    key: '2',
    label: 'Lesson02',
    children: <Lesson02/>,
  },
  {
    key: '3',
    label: 'Lesson03',
    children: <Lesson03/>,
  },
];

const App: React.FC = () => <Tabs defaultActiveKey="1" items={items} onChange={onChange} />;

export default App;