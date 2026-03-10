import React, { useState } from 'react';
import { Layout, Typography, Row, Col, Button, Badge, Space, message, ConfigProvider, theme, Drawer, Empty } from 'antd';
import { motion, AnimatePresence } from 'framer-motion';
// Оставляем только те иконки, которые реально используем в коде
import { Citrus, ShoppingCart, Trash2, Plus, Zap, Instagram, ChevronRight, MapPin } from 'lucide-react';
import confetti from 'canvas-confetti';

const { Header, Content, Footer } = Layout;
const { Title, Text, Paragraph } = Typography;

const DRINKS = [
  { id: 1, name: 'Golden Citron', price: 190, color: '#fadb14', desc: 'Классика с цедрой лимона.' },
  { id: 2, name: 'Pure Mint', price: 210, color: '#52c41a', desc: 'Свежесть горной мяты.' },
  { id: 3, name: 'Wild Berry', price: 245, color: '#ff4d4f', desc: 'Лесные ягоды и лед.' },
];

export default function App() {
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const add = (item) => {
    setCart([...cart, { ...item, cartId: Date.now() }]);
    message.success(`${item.name} в корзине!`);
    confetti({ particleCount: 100, spread: 70, origin: { y: 0.8 }, colors: [item.color, '#fff'] });
  };

  const remove = (id) => setCart(cart.filter(i => i.cartId !== id));
  const total = cart.reduce((sum, i) => sum + i.price, 0);

  return (
    <ConfigProvider theme={{ algorithm: theme.darkAlgorithm, token: { colorPrimary: '#fadb14', borderRadius: 24 } }}>
      <Layout style={{ minHeight: '100vh', background: '#050505' }}>
        
        {/* NAVBAR */}
        <Header style={{ 
          position: 'sticky', top: 0, zIndex: 1000, display: 'flex', 
          justifyContent: 'space-between', alignItems: 'center', padding: '0 8%',
          background: 'rgba(5, 5, 5, 0.8)', backdropFilter: 'blur(20px)', borderBottom: '1px solid #1a1a1a'
        }}>
          <Space>
            <motion.div whileHover={{ rotate: 180 }}><Citrus color="#fadb14" size={30} /></motion.div>
            <Title level={4} style={{ margin: 0, fontWeight: 900, letterSpacing: -1 }}>LIQUID.</Title>
          </Space>
          <Badge count={cart.length} color="#fadb14">
            <Button type="text" icon={<ShoppingCart color="#fff" size={24} />} onClick={() => setIsCartOpen(true)} />
          </Badge>
        </Header>

        <Content>
          {/* HERO */}
          <section style={{ padding: '120px 8% 60px', textAlign: 'center' }}>
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
              <Space style={{ background: '#111', padding: '5px 15px', borderRadius: 100, border: '1px solid #222', marginBottom: 20 }}>
                <Zap size={14} color="#fadb14" fill="#fadb14" />
                <Text style={{ fontSize: 12, color: '#fadb14' }}>BISHKEK FAST DELIVERY</Text>
              </Space>
              <Title style={{ fontSize: 'clamp(40px, 8vw, 80px)', fontWeight: 900, lineHeight: 1, margin: '20px 0' }}>
                НАТУРАЛЬНЫЙ <br/> <span style={{ color: '#fadb14' }}>FRESH</span> БАР
              </Title>
              <Button type="primary" size="large" style={{ height: 60, padding: '0 40px', fontWeight: 'bold', borderRadius: 100 }}>
                СМОТРЕТЬ МЕНЮ <ChevronRight size={18} />
              </Button>
            </motion.div>
          </section>

          {/* MENU GRID */}
          <div style={{ padding: '40px 8%' }}>
            <Row gutter={[24, 24]}>
              {DRINKS.map((item) => (
                <Col xs={24} md={8} key={item.id}>
                  <motion.div whileHover={{ y: -10 }}>
                    <div style={{ background: '#0a0a0a', padding: 30, borderRadius: 40, border: '1px solid #1a1a1a' }}>
                      <div style={{ background: item.color + '15', width: 70, height: 70, borderRadius: 20, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 24 }}>
                        <Citrus size={35} color={item.color} />
                      </div>
                      <Title level={3} style={{ margin: 0 }}>{item.name}</Title>
                      <Paragraph type="secondary">{item.desc}</Paragraph>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 30 }}>
                        <Title level={4} style={{ margin: 0 }}>{item.price} с</Title>
                        <Button type="primary" shape="circle" icon={<Plus />} size="large" onClick={() => add(item)} />
                      </div>
                    </div>
                  </motion.div>
                </Col>
              ))}
            </Row>
          </div>
        </Content>

        {/* CART DRAWER */}
        <Drawer title="Ваш заказ" open={isCartOpen} onClose={() => setIsCartOpen(false)} width={380}>
          {cart.length > 0 ? (
            <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
              <div style={{ flex: 1, overflowY: 'auto' }}>
                <AnimatePresence>
                  {cart.map(i => (
                    <motion.div key={i.cartId} exit={{ opacity: 0, x: -20 }} style={{ display: 'flex', justifyContent: 'space-between', padding: '15px 0', borderBottom: '1px solid #1a1a1a' }}>
                      <Text strong>{i.name}</Text>
                      <Space>
                        <Text>{i.price} с</Text>
                        <Button type="text" danger icon={<Trash2 size={16} />} onClick={() => remove(i.cartId)} />
                      </Space>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
              <div style={{ paddingTop: 20 }}>
                <Title level={3}>Итого: {total} сом</Title>
                <Button type="primary" block size="large" style={{ height: 60, fontWeight: 'bold' }}>ЗАКАЗАТЬ</Button>
              </div>
            </div>
          ) : <Empty description="Корзина пуста" />}
        </Drawer>

        <Footer style={{ background: '#000', padding: '60px 8%', textAlign: 'center' }}>
          <Space direction="vertical">
            <Title level={4} style={{ color: '#fff', margin: 0 }}>LIQUID.</Title>
            <Text type="secondary"><MapPin size={14} /> Бишкек, Кыргызстан</Text>
            <Space style={{ marginTop: 20 }}>
              <Instagram size={20} color="#444" />
            </Space>
          </Space>
        </Footer>
      </Layout>
    </ConfigProvider>
  );
}