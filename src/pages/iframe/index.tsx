import { lobeChat } from '@lobehub/chat-plugin-sdk/client';
import { Button } from 'antd';
import { memo, useEffect, useState } from 'react';
import { Center } from 'react-layout-kit';

import Data from '@/components/Render';
import { fetchClothes } from '@/services/clothes';
import { ResponseData } from '@/type';

const Render = memo(() => {
  // Initialize render state
  const [data, setData] = useState<ResponseData>();

  // Synchronize state from the main app at initialization
  useEffect(() => {
    lobeChat.getPluginMessage().then(setData);
  }, []);

  // Record request parameters
  const [payload, setPayload] = useState<any>();

  useEffect(() => {
    lobeChat.getPluginPayload().then((payload) => {
      if (payload.name === 'recommendClothes') {
        setPayload(payload.arguments);
      }
    });
  }, []);

  const fetchData = async () => {
    const data = await fetchClothes(payload);
    setData(data);
    lobeChat.setPluginMessage(data);
  };

  return data ? (
    <Data {...data}></Data>
  ) : (
    <Center style={{ height: 150 }}>
      <Button
        disabled={!payload}
        onClick={() => {
          fetchData();
        }}
        type={'primary'}
      >
        Fetch Clothes
      </Button>
    </Center>
  );
});

export default Render;
