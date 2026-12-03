import React, {useState} from 'react';
import {FlatList, TouchableOpacity} from 'react-native';
import ScreenContainer from '../../components/ScreenContainer';
import {STRINGS} from '../../i18n/en';
import {useLedgerRefresh} from '../../hooks/useLedgerRefresh';
import {createCustomCategory} from '../../services/category.service';
import {useSelector} from 'react-redux';
import {RootState} from '../../store';
import {Category} from '../../types/category.types';
import {
  AddBtn,
  AddLabel,
  Dot,
  Input,
  ItemRow,
  Name,
  Title,
} from './styles';

const Categories = () => {
  const refresh = useLedgerRefresh();
  const {categories} = useSelector((state: RootState) => state.ledger);
  const [name, setName] = useState('');

  const handleAdd = () => {
    if (!name.trim()) {
      return;
    }
    createCustomCategory(name.trim());
    setName('');
    refresh();
  };

  const renderItem = ({item}: {item: Category}) => (
    <ItemRow>
      <Dot color={item.color} />
      <Name>{item.name}</Name>
    </ItemRow>
  );

  return (
    <ScreenContainer>
      <Title>{STRINGS.CATEGORIES_TITLE}</Title>
      <Input
        placeholder={STRINGS.CATEGORIES_NAME}
        value={name}
        onChangeText={setName}
      />
      <TouchableOpacity onPress={handleAdd}>
        <AddBtn>
          <AddLabel>{STRINGS.CATEGORIES_ADD}</AddLabel>
        </AddBtn>
      </TouchableOpacity>
      <FlatList
        data={categories}
        keyExtractor={(item: Category) => item.id}
        renderItem={renderItem}
      />
    </ScreenContainer>
  );
};

export default Categories;