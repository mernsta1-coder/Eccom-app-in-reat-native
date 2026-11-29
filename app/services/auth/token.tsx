import AsyncStorage from "@react-native-async-storage/async-storage";
import { jwtDecode } from "jwt-decode";

type RoleProps = {
  setDisabled: React.Dispatch<React.SetStateAction<boolean>>;
};
export type JwtPayload = {
  role: string;
};
export const role = async ({ setDisabled }: RoleProps) => {
  const decoded = await AsyncStorage.getItem("userToken");
  if (!decoded) {
    return;
  }
  const result = jwtDecode<JwtPayload>(decoded);
  console.log("docoded", result);
  if (result.role == "admin") {
    setDisabled(true);
  }
};


export type disabled = {
  disabled:boolean;
  setDisabled:React.Dispatch<React.SetStateAction<boolean>>;
}



export const myButton = ({disabled,setDisabled}:disabled)=>{
  if(disabled){
    return;
  }
  setDisabled(true)
  setTimeout(() => {
    setDisabled(false)
  }, 1500);
}
