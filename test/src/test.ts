export const test = () => {
    

    // const name:String = "Mike";;//String

    // console.log(name);

    // const age:number = 25;

    // const isStudent:boolean = false;
    // const hobbies :string[] = ["Rading","Coding","Gaming"];

    // const address:object = {
    //     street:"123 Main St",
    //     city: "Los Angels",
    //     state: "CA"
    // };
    // const today:Date = new Date();
    // const none:null = null;
    // const notDefinded:undefined = undefined;
    // const random:any = "Hello World"; //anyはなんでもいいっていう型
    // const gender: "male" | "famale" = "male";
    // const value: String  | number | null = "Hello World";


    // //引数に文字列の配列を受け取り、その中身の順番を逆にして返す関数を作成する
    // //例：reverceArray["a","b","c"] => ["c","b","a"]

    // const reverseArray = (arr: string[],hasTom?:boolean): string[] => { //hasTomの変数を宣言
    //     const reverseArray:string[] = []; //空の配列を作成
    //     let index:number = arr.length -1; //arr.lengthは配列の要素数、配列は０から始まるので、
    //                                       //配列の最後の要素番号を取り出すために、-1している
    //     while(index >= 0){                //要素番号を１ずつ減らしつつ、reverseArrayに格納していく
    //         reverseArray.push(arr[index]);//pushは、指定した値を配列の末尾に追加するというメソッド
    //         index--;
    //     }
    //     if(hasTom){ //Javaでいうif(true)と同じ意味
    //         reverseArray.push("Tom");
    //     }

    //     return reverseArray;

    // }
    // console.log(reverseArray(["A","B","C"], true));


//     type UserPropses = {
//         userId: number;
//         name: string;
//         age: number;
//         email: string;
//         isActive: boolean;
//     }

//     type AdminUserProps = UserPropses& {
//         role: string;
//     }

//     const user = {
//         userId: 1,
//         name: "Mike",
//         age:25,
//         email: "mike@gmail.com",
//         isActive: true,
//     }
//     interface UserProps {  //ここでオブジェクト内の変数の型を定義するinterface
//         userId: number;
//         name: string;
//         age: number;
//         email: string;
//         isActive: boolean;
//     }
    
//     interface AdminUser extends UserProps{  //extendsは元の型を継承する型
//         role: string; 
//     }
    
    
//     const createAccount = (accountInfo: AdminUser) => {
//     }

//     createAccount({
//         userId: 1,
//         name: "Mike",
//         age:25,
//         email: "mike@gmail.com",
//         isActive: true,
//         role: "Admin",
//     }) ;

class User{  //classは設計図のようなもの
    userId: number;
    name: string;
    age:number;
    email: string;
    isActive: boolean;

    constructor(userId: number, name: string, age: number, email: string, isActive: boolean){ //constructorはuserを作る時の初期設定
        this.userId = userId;
        this.name = name;
        this.age = age;
        this.email = email;
        this.isActive = isActive;
    }
 getProfile(): string {
    return 'Name: ${this.name}, Age: ${thi.age}';
 }
}
const user = new User(1, "Mike", 25, "mike@gmail.com", true);
//public,private,protected




 }




