import { React, useEffect } from 'react';
import { ActivityIndicator, View, Modal, Text } from 'react-native';

const Loading = ({callback, infos}) => {
  useEffect(() => {
    callback();
  }, []);

  return (
    <View style={{position: "absolute", flex:1, elevation: 2000, zIndex: 2000, backgroundColor: "rgba(0,0,0,0.3)"}}>
      <Modal 
              visible={true} 
              onRequestClose = {() => {}}
              animationType="slide"
              transparent={true}
      >
        <View style={{
            flex:1, 
            backgroundColor: "rgba(0,0,0,0.3)",
            justifyContent: "center",
            alignItems: "center"
          }}>
          <ActivityIndicator size="large" color="black" />
          {infos &&
            <Text style={{color: "white", fontSize: 20, paddingHorizontal: 20, backgroundColor: "black", marginTop: 10}}>{infos}</Text>
          }
        </View>
      </Modal>
    </View>
  );
}

export default Loading;