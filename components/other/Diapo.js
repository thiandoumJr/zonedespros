import { useEffect, useRef, useState } from "react";
import { Dimensions, Image, StyleSheet, Text, View } from "react-native";
import Animated, { Easing, useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';
import { randomIntFromInterval } from "../../custom-functions/algos";



const Diapo = ({ celebrity, beforeCelebrityShow, afterCelebrityShow, adjustmentIndex }) => {
    const [toRenderBefore, setToRenderBefore] = useState([]);
    const [toRenderAfter, setToRenderAfter] = useState([]);
    const [toRenderCelebrity, setToRenderCelebrity] = useState([]);
    const [rendered, setRendered] = useState(false);

    const widthScreen = useRef(Dimensions.get('window').width);
    const numberOfDiapos = useRef(0);

    const translateX = useSharedValue(0);

    useEffect(() => {

        if(!rendered){
            constructDiapo();
        }else{
            let index = 0;
            const interval = setInterval(() => {
            console.log('width screen:');
            console.log(widthScreen.current);
            console.log('number of diapo:');
            console.log(numberOfDiapos.current);
            console.log('index:');
            console.log(index);
            translateX.value = withTiming(Number(+((numberOfDiapos.current * widthScreen.current) / 2) - (widthScreen.current / 2) - ((index + adjustmentIndex) * widthScreen.current)) 
            , {
                duration: 500,
                easing: Easing.inOut(Easing.ease),
            });
            
            index = index + 1;
            if(index >= (numberOfDiapos.current)){
              index = 0;
            }
            }, 7000);


            return () => clearInterval(interval);
        }
    }, [translateX, rendered]);


    const animatedStyle = useAnimatedStyle(() => ({
        transform: [{ translateX: translateX.value }],
    }));
  

  
    const constructDiapo = () => {
      console.log(celebrity);
      let before = constructAsideRendering(beforeCelebrityShow);
      let after = constructAsideRendering(afterCelebrityShow);
      let celeb = constructCelebrityRendering();
      setToRenderBefore([...before]);
      setToRenderAfter([...after]);
      setToRenderCelebrity([...celeb]);
      setRendered(true);
      numberOfDiapos.current = before.length + after.length + celeb.length ;
      translateX.value = Number(+((numberOfDiapos.current * widthScreen.current) / 2) - (widthScreen.current / 2) - (adjustmentIndex * widthScreen.current));
    };


    const constructCelebrityRendering = () => {
        let toRender = [];
        let onePage = [];

        if (celebrity && celebrity.id && celebrity.photo) {
          if (celebrity.data && celebrity.data.speeches && (celebrity.data.speeches.length > 0)) {
              let pickedNumber = randomIntFromInterval(0, celebrity.data.speeches.length - 1);
                  
              onePage.push(
                <Text style={{...styles.quote, fontFamily: "OpenSansBoldItalic"}}>
                  {celebrity.true_speech && '"'} {celebrity.data.speeches[pickedNumber]} {celebrity.true_speech && '"'}
                </Text>
              );
          }
          
          onePage.push(
            <Image source={{ uri: celebrity.photo }} style={styles.photo} resizeMode="contain" />
          );

          if(celebrity.true_speech) {
            onePage.push(
                <View style={{ flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
                  <Text style={{...styles.name, fontFamily: "OpenSansBold"}}>
                    {celebrity.name}
                  </Text>
                  <Text style={{...styles.title, fontFamily: "OpenSansRegular"}}>
                    {celebrity.title}
                  </Text>
                </View>
              );
          }
        }

        if(onePage && onePage.length>0){
            toRender.push(
                <View style={styles.pageContent}>
                    {onePage}
                </View>
            );
        }

        return toRender;
      };

      const constructAsideRendering = (entryData) => {
        let toRender = [];
      
        if (entryData && Array.isArray(entryData)) {
            for (let i = 0; i < entryData.length; i++) {
              let subData = entryData[i];

              let subRender = [];
      
              if (subData && Array.isArray(subData) && (subData.length>0)) {
                  subRender.push(
                    <Text style={{...styles.h3, fontFamily: "OpenSansBold"}}>
                      {subData[0]}
                    </Text>
                  );
      
                  for (let i = 1; i < subData.length; i++) {
                    subRender.push(
                      <View style={styles.separator}></View>
                    );
                    
                    subRender.push(
                        <Text style={{...styles.h3, fontFamily: "OpenSansBold"}}>{subData[i]}</Text>
                    );
                  }
              }
              else if (subData && subData.text && subData.imageSource && subData.imageStyle && subData.imageResizeMode) {
                  subRender.push(
                      <View style={styles.pageContent}>
                          <Image source={subData.imageSource} style={subData.imageStyle} resizeMode={subData.imageResizeMode}/>
                          <Text style={{...styles.h3, fontFamily: "OpenSansBold"}}>{subData.text}</Text>
                      </View>
                  );
              } 
              else {
                    subRender.push(
                    <Text style={{...styles.h3, fontFamily: "OpenSansBold"}}>
                        {subData}
                    </Text>
                    );
              }
                      
              toRender.push(
                <View style={styles.pageContent}>
                    {subRender}
                </View>
              );
            }
        }
        else if (entryData && entryData.text && entryData.imageSource && entryData.imageStyle && entryData.imageResizeMode) {
            toRender.push(
                <View style={styles.pageContent}>
                    <Image source={entryData.imageSource} style={entryData.imageStyle} resizeMode={entryData.imageResizeMode}/>
                    <Text style={{...styles.h4, fontFamily: "OpenSansBold"}}>{entryData.text}</Text>
                </View>
            );
        }
        else if(entryData) {
            toRender.push(
                <View style={styles.pageContent}>
                    <Text style={{...styles.h3, fontFamily: "OpenSansBold"}}>
                        {entryData}
                    </Text>
                </View>
            );
        }
       
        return toRender;
    }



    return (
          <Animated.View style={[
            {flexDirection: 'row', width: widthScreen.current * numberOfDiapos.current}
            , animatedStyle,
            ]}>
            
            {[...toRenderBefore.map((page, index) => (
              <View key={"before-"+index} style={{
                width: widthScreen.current,
                }}>
                <View style={{width: "100%", padding: 10, alignSelf: "center"}}>
                  {page}
                </View>
              </View>
            )),
            ...toRenderCelebrity.map((page, index) => (
              <View key={"celeb-"+index} style={{
                width: widthScreen.current,
                }}>
                <View style={{width: "100%", padding: 10, alignSelf: "center"}}>
                  {page}
                </View>
              </View>
              
            )),
            ...toRenderAfter.map((page, index) => (
              <View key={"after-"+index} style={{
                width: widthScreen.current,
                }}>
                <View style={{width: "100%", padding: 10, alignSelf: "center"}}>
                  {page}
                </View>
              </View>
            ))
            ]}

          </Animated.View>
      );
                

  };




export default Diapo;


const styles = StyleSheet.create({
    quote: {
      fontSize: 25,
      color: "black",
      textAlign: "center"
    },
    photo: {
      width: 150,
      height: undefined,
      aspectRatio: 1
    },
    name: {
      fontSize: 18,
      color: "black",
      textAlign: "center"
    },
    title: {
      fontSize: 18,
      color: "black",
      textAlign: "center"
    },
    h2: {
      fontSize: 25,
      color: "black",
      textAlign: "center"
    },
    h3: {
      fontSize: 22,
      color: "black",
      textAlign: "center"
    },
    h4: {
      fontSize: 18,
      color: "black",
      textAlign: "center"
    },
    separator: {
      width: 90,
      height: 2,
      borderTopWidth: 1,
      marginVertical: 10,
      color: "black"
    },
    pageContent: {
      flexDirection: "column",
      justifyContent: "space-around",
      alignItems: "center"
    }
        

  });