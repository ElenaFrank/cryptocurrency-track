
import { Layout, Card, Statistic, List, Typography, Tag } from 'antd';
import { ArrowDownOutlined, ArrowUpOutlined } from '@ant-design/icons';
import { capitalize } from '../../utils';
import { useContext } from 'react';
import CryptoContext from '../../conext/crypto-context';

const siderStyle = {
  padding: '1rem',
};

function getArrowAppOrDown(condition) {
  return condition ? <ArrowUpOutlined /> : <ArrowDownOutlined />
}

function getColorArgument(condition) {
  return condition ? "success" : "danger"
}

export default function AppSider() {

  const {assets} = useContext(CryptoContext)

   return <Layout.Sider width="25%" style={siderStyle}>

    {assets.map(asset => (
      <Card key={asset.id} style={{ marginBottom: '1rem' }}>
        <Statistic
          title={capitalize(asset.id)}
          value={asset.totalAmount}
          precision={2}
          valueStyle={{ color: asset.grow ? '#3f8600' : '#cf1322' }}
          prefix={getArrowAppOrDown(asset.grow)}
          suffix="$"
        />
        <List
          size='small'
          dataSource={[
            {title: 'Total Profit', value: asset.totalProfit, isTag: true},
            {title: 'Asset Amount', value: asset.amount, isPlain: true},
            // {title: 'Difference', value: asset.growPercent}
          ]}
          renderItem={(item) => (
            <List.Item>
              <span>{item.title}</span>

              <span>
                {item.isTag && (
                  <Tag icon={getArrowAppOrDown(asset.grow)} color={asset.grow ? "success" : "error"}>
                    {asset.growPercent}%
                  </Tag>
                )}
                {item.isPlain && item.value}
                {!item.isPlain && <Typography.Text type={getColorArgument(asset.grow)}>{item.value.toFixed(2)}$</Typography.Text>}
              </span>
              </List.Item>
          )}
        />
      </Card>
    ))}
  </Layout.Sider>
}