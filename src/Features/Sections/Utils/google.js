import { Client } from "@googlemaps/google-maps-services-js"

const client = new Client()
export const autocomplete = async(input)=> {
    try{
        const key = 'AIzaSyA09pqSgpkTTnmirImjgVupE2oIp1HUXoc'
        const response = await client.placeAutocomplete({
            params:{
                input,
                key
            }
        })
        return response.data.predictions;

    }catch(error){
        console.log(error.message) 
    }
}