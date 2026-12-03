import React, {PropsWithChildren} from 'react';
import {Container, Content, FlexContent, Scroll} from './styles';

type Props = PropsWithChildren<{
  scroll?: boolean;
}>;

const ScreenContainer = ({children, scroll = true}: Props) => (
  <Container edges={['top', 'left', 'right']}>
    {scroll ? (
      <Scroll>
        <Content>{children}</Content>
      </Scroll>
    ) : (
      <FlexContent>{children}</FlexContent>
    )}
  </Container>
);

export default ScreenContainer;