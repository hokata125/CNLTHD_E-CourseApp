import { FlatList, Image, Text, TouchableOpacity, View } from "react-native";
import Styles from "../../styles/Styles";
import { useState, useEffect } from "react";
import Apis, { endpoints } from "../../configs/Apis";
import { Chip, List, Searchbar } from "react-native-paper";
import MyIndicator from "../../components/MyIndicator";

const Home = () => {
  const [cates, setCates] = useState([]);
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(false);
  const [q, setQ] = useState();
  const [cateId, setCateId] = useState();
  const [page, setPage] = useState(1);

  const loadCates = async () => {
    let res = await Apis.get(endpoints["categories"]);
    setCates(res.data);
  };

  const loadCourses = async () => {
    try {
      setLoading(true);

      let url = `${endpoints["courses"]}?page=${page}`;

      if (q) {
        url = `${url}&kw=${q}`;
      }

      if (cateId) {
        url = `${url}&cate_id=${cateId}`;
      }

      let res = await Apis.get(url);

      if (page === 1) setCourses(res.data.results);
      else if (page > 1) setCourses([...courses, ...res.data.results]);
    } catch (ex) {
    } finally {
      setLoading(false);
    }
  };

  const loadMore = () => {
    setPage(page + 1);
  };

  useEffect(() => {
    loadCates();
  }, []);

  // debounce: phai lam trong btl (*)
  useEffect(() => {
    let timer = setTimeout(() => {
      loadCourses();
    }, 500);

    return () => clearTimeout(timer);
  }, [q, cateId, page]);

  return (
    <View style={Styles.container}>
      <Text style={Styles.subject}>{"Chu de:"}</Text>
      <View style={{ flexDirection: "row", flexWrap: "wrap" }}>
        <TouchableOpacity onPress={() => setCateId(null)}>
          <Chip style={{ margin: 5 }}>All</Chip>
        </TouchableOpacity>

        {cates.map((c) => (
          <TouchableOpacity key={c.id} onPress={() => setCateId(c.id)}>
            <Chip style={{ margin: 5 }}>{c.name}</Chip>
          </TouchableOpacity>
        ))}
      </View>

      <Searchbar placeholder="Tìm khóa học..." value={q} onChangeText={setQ} />

      <Text style={Styles.subject}>{"Khoa hoc:"}</Text>
      <FlatList
        ListFooterComponent={loading && <MyIndicator />}
        data={courses}
        //onEndReached={loadMore}
        renderItem={({ item }) => (
          <List.Item
            title={item.subject}
            description={item.created_date}
            left={(props) => (
              <Image style={Styles.imgbox} source={{ uri: item.image }}></Image>
            )}
          />
        )}
      />
    </View>
  );
};

export default Home;
