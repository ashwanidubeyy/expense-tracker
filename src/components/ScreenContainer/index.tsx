import React, {PropsWithChildren} from 'react';
import {Container, Content} from './styles';

const ScreenContainer = ({children}: PropsWithChildren) => (
  <Container>
    <Content>{children}</Content>
  </Container>
);

export default ScreenContainer;