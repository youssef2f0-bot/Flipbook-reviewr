import React from 'react';
import styled from 'styled-components';

// تعريف أبعاد صفحة A4 بالبكسل (عرض 210 مم × ارتفاع 297 مم)
// تحويل من مم إلى بكسل بمعامل 3.779528 (96 dpi)
const A4_WIDTH = 210 * 3.779528;
const A4_HEIGHT = 297 * 3.779528;

const PageContainer = styled.div`
  background-color: white;
  color: #333;
  border: 1px solid #ddd;
  width: 100%;
  height: 100%;
  overflow: hidden;
  box-shadow: 0 0 15px rgba(0, 0, 0, 0.1);
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  padding: 20px;
  box-sizing: border-box;
  background-image: linear-gradient(to right, rgba(0,0,0,0.03) 0%, rgba(0,0,0,0) 10%);
`;

const PageContent = styled.div`
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  padding: 20px;
  box-sizing: border-box;
  
  h2 {
    margin-bottom: 20px;
    text-align: center;
  }
  
  p {
    margin-bottom: 15px;
    line-height: 1.6;
  }
`;

// مكون الصفحة العادية
const Page = React.forwardRef((props, ref) => {
  return (
    <PageContainer ref={ref} data-density="soft">
      <PageContent>{props.children}</PageContent>
    </PageContainer>
  );
});

// مكون غلاف الكتاب
const Cover = React.forwardRef((props, ref) => {
  return (
    <PageContainer 
      ref={ref} 
      data-density="hard"
      style={{
        backgroundColor: '#4a6fa5',
        color: 'white',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        fontSize: '24px',
        fontWeight: 'bold'
      }}
    >
      <PageContent>{props.children}</PageContent>
    </PageContainer>
  );
});

export { Page, Cover, A4_WIDTH, A4_HEIGHT };