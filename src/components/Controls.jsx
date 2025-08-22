import React from 'react';
import styled from 'styled-components';

const ControlsContainer = styled.div`
  display: flex;
  justify-content: space-between;
  width: 200px;
  margin-top: 20px;
`;

const Button = styled.button`
  background-color: #4a6fa5;
  color: white;
  border: none;
  border-radius: 50%;
  width: 50px;
  height: 50px;
  display: flex;
  justify-content: center;
  align-items: center;
  cursor: pointer;
  font-size: 24px;
  box-shadow: 0 2px 5px rgba(0, 0, 0, 0.2);
  transition: all 0.2s ease;
  
  &:hover {
    background-color: #3a5a8c;
    transform: scale(1.05);
  }
  
  &:active {
    transform: scale(0.95);
  }
  
  &:disabled {
    background-color: #cccccc;
    cursor: not-allowed;
  }
`;

const Controls = ({ onPrevPage, onNextPage, isFirstPage, isLastPage }) => {
  return (
    <ControlsContainer>
      <Button onClick={onPrevPage} disabled={isFirstPage} aria-label="الصفحة السابقة">
        &#10094;
      </Button>
      <Button onClick={onNextPage} disabled={isLastPage} aria-label="الصفحة التالية">
        &#10095;
      </Button>
    </ControlsContainer>
  );
};

export default Controls;