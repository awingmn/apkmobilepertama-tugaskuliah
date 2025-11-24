// React Native Tree View for Android and IOS devices
// https://aboutreact.com/react-native-final-tree-view/

// import React in our code
import React from 'react';

// import all the components we are going to use
import {SafeAreaView, Image, StatusBar, Text, View, ScrollView, TouchableOpacity, StyleSheet} from 'react-native';

//import library for the TreeView
import TreeView from 'react-native-final-tree-view';
import Icon from 'react-native-vector-icons/Ionicons';
import {StackActions} from '@react-navigation/native';

//Dummy data for the Tree View
const state = {
  data: [
    {
      id: '1',
      name: 'Kulit Normal',
      children: [
        {
          id: 'Ciri-ciri: ',
          name: 'Jenis kulit ini cenderung memiliki keseimbangan antara jumlah kandungan air dan minyak, sehingga tidak terlalu kering tapi juga tidak terlalu berminyak. Jenis kulit seperti ini biasanya jarang memiliki masalah kulit, tidak terlalu sensitif, terlihat bercahaya, dan pori-pori pun hampir tak terlihat. Jenis kulit normal juga lebih mudah dirawat.',
        },
        {
          id: 'Cara Perawatan: ',
          name: 'Perawatan jenis kulit normal cenderung mudah. Anda cukup menggunakan perawatan kulit biasa atau diformulasikan secara khusus untuk kulit normal. Gunakan sabun pembersih dengan bahan kimia lembut dan hindari menggosok wajah terlalu kasar. Anda bisa membilas dengan air hangat, lalu keringkan dengan handuk berbahan lembut.)',
        },
      ],
    },
    {
      id: '2',
      name: 'Kulit Kering',
      children: [
        {
          id: 'Ciri-ciri: ',
          name: 'Kulit kering umumnya terjadi akibat rendahnya tingkat kelembapan pada lapisan kulit terluar. Hal ini mengakibatkan kulit kering mudah pecah-pecah dan mengalami keretakan pada permukaan kulit. Pemilik kulit kering biasanya memiliki pori-pori kulit yang hampir tak terlihat, permukaan luar kulit terlihat kasar dan kusam, serta kulit kurang elastis. Jenis kulit ini juga lebih mudah memerah, gatal, bersisik, dan meradang. Kulit kering bisa disebabkan oleh faktor genetik, usia, perubahan hormon, cuaca dingin, paparan sinar matahari, mandi air panas terlalu lama, efek samping obat-obatan, atau bahan yang terkandung dalam produk sabun, kosmetik, dan pembersih.',
        },
        {
          id: 'Cara Perawatan: ',
          name: 'Untuk merawat jenis kulit kering, gunakan pembersih dengan bahan yang mampu melembapkan kulit, seperti emolien, dan hindari produk yang mengandung alkohol atau pewangi. Setelah selesai dibersihkan, Anda bisa menggunakan pelembap agar kulit tidak mudah kering. Selain itu, hindari terlalu lama mandi dan mencuci muka dengan air hangat.',
        },
      ],
    },
    {
      id: '3',
      name: 'Kulit Berminyak',
      children: [
        {
          id: 'Ciri-ciri: ',
          name: 'Jenis kulit berminyak cenderung licin dan mengkilap karena produksi minyak atau sebum yang berlebih. Sebum dihasilkan secara alami oleh kelenjar minyak atau kelenjar sebaceous di bawah permukaan kulit. Meski sebum berfungsi untuk melindungi dan melembapkan kulit, namun kelebihan sebum akan menyebabkan kulit menjadi berminyak, pori-pori tersumbat, dan membuat kulit rentan mengalami jerawat. Tingginya produksi sebum dapat dipengaruhi oleh faktor genetik, perubahan hormon, atau stres. Jenis kulit berminyak cenderung memiliki pori-pori besar, terlihat berkilau namun kusam, dan biasanya disertai komedo, jerawat, serta noda hitam.',
        },
        {
          id: 'Cara Perawatan: ',
          name: 'Ada beragam cara untuk merawat kulit berminyak, salah satunya dengan mencuci muka secara rutin 2 kali sehari dengan sabun cuci muka yang mengandung gliserin. Setelah selesai dibersihkan, Anda bisa menggunakan produk perawatan kulit lain, yaitu astringent atau toner yang mengandung benzoil peroksida, asam salisilat, dan asam glikolat. Selain itu, pilihlah produk kosmetik dengan kandungan air dan berlabel noncomedogenic yang tidak menyebabkan penyumbatan pada pori-pori. Anda juga bisa menggunakan kertas minyak dan masker khusus kulit berminyak untuk menghilangkan minyak berlebih yang menempel di kulit. Ada beberapa bahan alami yang dapat digunakan sebagai masker, antara lain madu, lidah buaya, tomat, dan minyak jojoba. Selain beberapa cara di atas, pemilik jenis kulit berminyak juga sebaiknya menghindari makanan yang tidak sehat, seperti gorengan, makanan cepat saji, dan makanan dengan kadar gula tinggi.',
        },
      ],
    },
    {
      id: '4',
      name: 'Kulit Sensitif',
      children: [
        {
          id: 'Ciri-ciri: ',
          name: 'Jenis kulit sensitif umumnya sangat peka dan mudah sekali mengalami alergi atau iritasi dan ruam sebagai reaksi terhadap faktor tertentu, seperti lingkungan, makanan, atau penggunaan produk kosmetik. Kulit sensitif mudah terkelupas, gatal, kering, kemerahan, dan terasa perih (breakout) ketika terjadi kontak dengan berbagai hal yang dapat memicu munculnya gejala kulit sensitif.',
        },
        {
          id: 'Cara Perawatan: ',
          name: 'Perawatan kulit sensitif bisa dilakukan dengan mengetahui pemicu yang menyebabkan reaksi alergi atau iritasi. Gunakan sabun berbahan lembut dan bilaslah dengan air hangat. Usahakan untuk tidak menggosok terlalu kencang saat membersihkan kulit. Pemilik kulit sensitif juga disarankan untuk tidak menggunakan produk perawatan yang mengandung alkohol, asam, dan pewangi karena bahan-bahan tersebut mudah menyebabkan iritasi. Anda bisa menggunakan produk perawatan yang mengandung lidah buaya, chamomile, teh hijau, polifenol, dan gandum',
        },
      ],
    },
    {
      id: '5',
      name: 'Kulit Kombinasi',
      children: [
        {
          id: 'Ciri-ciri: ',
          name: 'Jenis kulit kombinasi adalah perpaduan antara kulit berminyak dan kulit kering. Seseorang dengan jenis kulit ini memiliki kulit berminyak. Jenis kulit ini dapat dipengaruhi oleh faktor genetik dan peningkatan hormon selama masa pubertas.',
        },
        {
          id: 'Cara Perawatan: ',
          name: 'Cara terbaik untuk merawat kulit kombinasi adalah dengan menggunakan produk pembersih dan pelembap yang diformulasikan khusus untuk jenis kulit kombinasi. Produk ini mampu mengurangi kadar minyak di daerah zona T sekaligus melembapkan area pipi. Bersihkan 2 kali sehari secara rutin. Hindari penggunaan produk pembersih yang mengandung alkohol, asam salisilat, dan benzoil peroksida. Bahan-bahan ini dapat menyebabkan kulit menjadi kering.',
        },
      ],
    },
  ],
};

const getIndicator = (isExpanded, hasChildrenNodes) => {
  if (!hasChildrenNodes) {
    return '*';
  } else if (isExpanded) {
    return '-';
  } else {
    return '+';
  }
};

const Infos = (props) => {
  return (
    <SafeAreaView style={{flex: 1,  backgroundColor: '#DA70D6'}}>
    <StatusBar barStyle="light-content" backgroundColor="#000000"/>
    <View style={{
      backgroundColor: 'purple',
      paddingVertical: 20,
      justifyContent: 'center',
      alignItems: 'center',
      elevation: 3,
    }}>
      <Text style={{color: '#ffffff', fontWeight: 'bold', fontSize: 20}}>
        INFO
      </Text>
    </View>
      <ScrollView>
      <View  style={tampilan.ket}>
         <Text style={tampilan.text2}>        Penyakit kulit ada beragam dengan penyebab yang bervariasi pula. Ada penyakit kulit yang disebabkan oleh reaksi alergi, ada pula yang terjadi karena infeksi jamur hingga bakteri. Begitu pun dengan gejalanya, dari penyakit kulit yang ringan hingga berat. Oleh karena itu, penting bagi Anda mengetahui beragam penyakit kulit.</Text>
          <Text style={tampilan.text3}>    Kulit merupakan organ terbesar pada tubuh. Fungsinya untuk melindungi tubuh dari bakteri, virus, dan sinar matahari, membantu mengatur suhu tubuh, merasakan sensasi sentuhan dan nyeri, serta menghasilkan vitamin D. Sebagai bagian terluar tubuh yang menerima berbagai paparan dari lingkungan, kulit dapat dengan mudah mengalami gangguan atau penyakit. Penyakit kulit dapat muncul secara tak terduga, dan banyak orang menganggap penyebabnya selalu berkaitan dengan kebersihan tubuh yang buruk. Padahal, ada banyak faktor yang bisa menyebabkan munculnya penyakit kulit.</Text>
      </View>
      
      <View style={tampilan.pejelasan}>
      <Text style={tampilan.datakulit}>Jenis-Jenis Kulit</Text>
        <TreeView
          data={state.data}
          renderNode={
            ({
              node,
              level,
              isExpanded,
              hasChildrenNodes
            }) => {
            return (
              <View style={tampilan.backdatalit}>
                <Text
                  style={{
                    marginLeft: 25 * level,
                    fontSize: 18,
                    textAlign: 'justify',
                    color: '#000000',
                    fontWeight: 'bold',
                    marginRight: 20,
                    marginLeft: 20,
                    marginBottom: 10,
                  }}>
                  {getIndicator(isExpanded, hasChildrenNodes)}
                  {node.name}
                </Text>
              </View>
            
            );
          }}
        />
      </View>
      <View style={tampilan.kson}></View>
      </ScrollView>
      <View
        style={{
          flexDirection: 'row',
          paddingTop: 5,
          backgroundColor: '#800080',
        }}>
        <TouchableOpacity
          style={{justifyContent: 'center', alignItems: 'center', flex: 1}}
           onPress={()=> props.navigation.dispatch(StackActions.replace('Home'))}>
          <Icon name="home" size={25} color="#ffffff" />
          <Text style={{color: '#ffffff'}}>Home</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={{justifyContent: 'center', alignItems: 'center', flex: 1}}
           onPress={()=> props.navigation.dispatch(StackActions.replace('About'))}>
          <Icon name="file-tray-full" size={25} color="#fff" />
          <Text style={{color: '#fff'}}>Diagnosa</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={{justifyContent: 'center', alignItems: 'center', flex: 1}}
           onPress={()=> props.navigation.dispatch(StackActions.replace('Infos'))}>
          <Icon name="file-tray-full" size={25} color="#000" />
          <Text style={{color: '#000'}}>Information</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={{justifyContent: 'center', alignItems: 'center', flex: 1}}
           onPress={()=> props.navigation.dispatch(StackActions.replace('Diagnosa'))}>
          <Icon name="search" size={25} color="#fff" />
          <Text style={{color: '#fff'}}>Help Center</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={{justifyContent: 'center', alignItems: 'center', flex: 1}}
          onPress={()=> props.navigation.dispatch(StackActions.replace('Tentang'))}>
          <Icon name="person" size={25} color="#ffffff" />
          <Text style={{color: '#ffffff'}}>User</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const tampilan = StyleSheet.create({
    datakulit: {
        backgroundColor:'#DDA0DD',
        color: '#000000',
        paddingVertical: 5,
        paddingHorizontal: 20,
        marginHorizontal: 10,
        borderRadius: 0,
        elevation:7,
        fontWeight: 'bold',
        width: 372,
        alignItems:'center', 
        alignContent:'center',
        fontSize: 20,
        textAlign: 'center',
    },
    backdatalit: {
      marginRight: 10,
      marginLeft: 10,
      backgroundColor: '#DDA0DD',
      elevation: 7,
    },
    kson: {
      marginRight: 10,
      marginLeft: 10,
      backgroundColor: '#DDA0DD',
      elevation: 7,
      marginTop: 10,
    },
    pejelasan: {
      padding: 10, 
      backgroundColor: '#DA70D6', 
      marginTop: 30
    },

    text2: {
      textAlign: 'justify', 
      fontWeight:'bold',
      color: '#000000',
      fontSize:15, 
      fontSize: 18,
      marginTop: '-6%',
    },

    text3: {
      textAlign: 'justify', 
      fontWeight:'bold',
      color: '#000000',
      fontSize:15, 
      fontSize: 18,
      marginTop: '-0%',
      marginBottom: '-5%',
    },

    ket: {
      paddingVertical: 30,
      paddingHorizontal: 20,
      marginHorizontal: 20,
      marginTop: 20,
      justifyContent: 'center', 
      alignItems: 'stretch', 
      fontWeight: 'bold',
      backgroundColor:'#DDA0DD',
      elevation:7,
      marginBottom: '-5%',
    },
});
export default Infos;