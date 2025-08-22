import React, { useState, useRef } from 'react';
import HTMLFlipBook from 'react-pageflip';
import styled from 'styled-components';
import { Howl } from 'howler';
import { Page, Cover, A4_WIDTH, A4_HEIGHT } from './components/Page';
import Controls from './components/Controls';

// استيراد صوت تقليب الصفحات
// في التطبيق الفعلي، يجب استبدال هذا برابط لملف صوت حقيقي
const PAGE_FLIP_SOUND_URL = 'https://freesound.org/data/previews/456/456602_5121236-lq.mp3';

// تعريف المكونات المنسقة
const FlipbookContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  flex-direction: column;
  height: 100vh;
  width: 100vw;
  overflow: hidden;
  background-color: #f5f5f5;
`;

const BookWrapper = styled.div`
  position: relative;
  width: ${A4_WIDTH * 2}px;
  height: ${A4_HEIGHT}px;
  max-width: 90vw;
  max-height: 80vh;
  margin: 0 auto;
  
  @media (max-width: 1200px) {
    transform: scale(0.8);
  }
  
  @media (max-width: 768px) {
    transform: scale(0.6);
  }
`;

// المكون الرئيسي
function App() {
  const [page, setPage] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const book = useRef();
  
  // إنشاء كائن الصوت
  const sound = new Howl({
    src: [PAGE_FLIP_SOUND_URL],
    volume: 0.5,
    preload: true,
    html5: true
  });

  // دالة للتعامل مع تغيير الصفحة
  const handlePageFlip = (e) => {
    setPage(e.data);
    // تشغيل صوت تقليب الصفحات
    sound.play();
  };

  // دالة للانتقال إلى الصفحة التالية
  const nextPage = () => {
    if (book.current && page < totalPages - 1) {
      book.current.pageFlip().flipNext();
    }
  };

  // دالة للانتقال إلى الصفحة السابقة
  const prevPage = () => {
    if (book.current && page > 0) {
      book.current.pageFlip().flipPrev();
    }
  };

  // دالة تنفذ عند تحميل الكتاب
  const onInit = (e) => {
    setTotalPages(e.data.pages.length);
  };

  return (
    <FlipbookContainer>
      <BookWrapper>
        <HTMLFlipBook
          width={A4_WIDTH}
          height={A4_HEIGHT}
          size="fixed"
          minWidth={300}
          maxWidth={1000}
          minHeight={400}
          maxHeight={1533}
          maxShadowOpacity={0.5}
          showCover={true}
          mobileScrollSupport={true}
          onFlip={handlePageFlip}
          onInit={onInit}
          className="flip-book"
          ref={book}
          flippingTime={1000}
          useMouseEvents={true}
          usePortrait={false}
          startPage={0}
          drawShadow={true}
          autoSize={false}
        >
          <Cover>كتاب تفاعلي</Cover>
          <Page>
            <h2>صفحة 1</h2>
            <p>هذا مثال لمحتوى الصفحة الأولى في الكتاب التفاعلي.</p>
            <p>يمكنك تقليب الصفحات باستخدام الأسهم أو السحب باللمس.</p>
          </Page>
          <Page>
            <h2>صفحة 2</h2>
            <p>هذا مثال لمحتوى الصفحة الثانية في الكتاب التفاعلي.</p>
            <p>يمكنك إضافة نصوص، صور، أو أي محتوى آخر هنا.</p>
          </Page>
          <Page>
            <h2>صفحة 3</h2>
            <p>هذا مثال لمحتوى الصفحة الثالثة في الكتاب التفاعلي.</p>
            <p>استمتع بتجربة تقليب الصفحات الواقعية مع الصوت.</p>
          </Page>
          <Page>
            <h2>صفحة 4</h2>
            <p>هذا مثال لمحتوى الصفحة الرابعة في الكتاب التفاعلي.</p>
            <p>يمكنك تخصيص تصميم كل صفحة حسب احتياجاتك.</p>
          </Page>
          <Page>
            <h2>صفحة 5</h2>
            <p>هذا مثال لمحتوى الصفحة الخامسة في الكتاب التفاعلي.</p>
            <p>جرب استخدام الأسهم للتنقل بين الصفحات.</p>
          </Page>
          <Cover>النهاية</Cover>
        </HTMLFlipBook>
      </BookWrapper>

      <Controls 
        onPrevPage={prevPage} 
        onNextPage={nextPage} 
        isFirstPage={page === 0} 
        isLastPage={page === totalPages - 1} 
      />
    </FlipbookContainer>
  );
}

export default App;