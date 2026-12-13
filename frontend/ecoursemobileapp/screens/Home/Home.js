import { ActivityIndicator, FlatList, Image, Text, View } from "react-native"
import Styles from "../../styles/Styles";
import { useState, useEffect } from "react";
import Apis, { endpoints } from "../../configs/Apis";
import { Chip, List } from "react-native-paper";
import MyIndicator from "../../components/MyIndicator";

const Home = () => {
    const [cates, setCates] = useState([]);
    const [courses, setCourses] = useState([]);
    const [loading, setLoading] = useState(false);

    const loadCates = async () => {
        let res = await Apis.get(endpoints['categories']);
        setCates(res.data);
    };

    const loadCourses = async () => {
        try{
            setLoading(true);
            let res = await Apis.get(endpoints['courses']);
            setCourses(res.data.results);
        } catch(ex){

        } finally {
            setLoading(false)
        }
    };

    useEffect(() => {
        loadCates();
    }, []);

    useEffect(() => {
        loadCourses();
    }, [])

    return (
        <View style={Styles.container}>
            <Text style={Styles.subject}>{'Chu de:'}</Text>
            <View style={{flexDirection: 'row', flexWrap: 'wrap'}}>
                {cates.map(c => <Chip style={{margin: 5, backgroundColor: 'powderblue'}} key={c.id}>{c.name}</Chip>)}
            </View>
            
            <Text style={Styles.subject}>{'Khoa hoc:'}</Text>
            <FlatList ListFooterComponent={loading && <MyIndicator/>} data={courses} renderItem={({item}) =>
                    <List.Item
                        title={item.subject}
                        description={item.created_date}
                        left={props => <Image style={Styles.imgbox} source={{uri: item.image}}></Image>}
                    />
                }/>
        </View>
    )
}

export default Home;