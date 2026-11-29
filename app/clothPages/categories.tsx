import axios from 'axios'
import { apiUrl } from "@/constants/api";
import { useLocalSearchParams } from 'expo-router';
import React, { useEffect } from 'react'
import { Text } from 'react-native'
const categories = () => {
    const {category} = useLocalSearchParams();
    console.log("category",category);

    const fetchCategories = async()=>{
        try{
            const res = await axios.get(apiUrl(`/get-all-products?category=${category}`))
            console.log("categoryiesssssssss",res.data)
            
        }catch(err){
            console.log("err",err)
        }
    }
    useEffect(()=>{
        fetchCategories();
    },[])
  return (
   <Text>hi there </Text>
  )
}

export default categories