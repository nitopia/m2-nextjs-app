import {useForm} from "react-hook-form"
interface RegisterRequestType {
  username: string,
  phoneNumber: string,
  address: {
    addressLine1: string,
    addressLine2: string,
    road: string,
    linkAddress: string
  },
  email: string,
  password: string,
  confirmPassword: string,
  profile: string
}

export default function RegisterForm() {

  // useForm (register, handleSubmit, formState)
  const {
    register,//ចាំចាប់យករាល់ការបញ្ចូលទិន្នន័យពីអ្នកប្រើប្រាស់
    handleSubmit, //សរសេរ logic ដើម្បីទាញយកព័ត៌មានពីការបញ្ចូលរបស់អ្នកប្រើប្រាស់ដើម្បីអនុវត្តការងារជាមួយ Api (side-effect),
    formState: { errors }
  } = useForm({
    defaultValues: {
      username: "istad",
      phoneNumber: "",
      address: {
        addressLine1: "",
        addressLine2: "",
        road: "",
        linkAddress: ""
      },
      email: "",
      password: "Dlx0z?FawqwP*ot",
      confirmPassword: "qFTqHjr2Pcz4a",
      profile: "https://i.pinimg.com/736x/f7/34/a7/f734a768d85c2a743c35d667e3cde441.jpg"
    }
  });

  // logic handle register
  const onHandleRegisterForm = async (e:RegisterRequestType) => {

    console.log(`Form Register: `, e)

    try {
      const response = await
        fetch('/api/auth/register', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify(e)
        })

      if(response.ok){
        const responseData = await response.json()

        console.log(`=====> UserRegisterData: `, responseData);

        return responseData;
      }
    } catch (error) {
      console.log(error);
    }
  }
}
