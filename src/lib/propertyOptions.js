import { nanoid } from "nanoid";
import { randomId } from "@mantine/hooks";
const options = [
    {
        id:nanoid(),
        title: 'Bedrooms',
        picture:'https://assets.disqav.com/images/bed.png'
    },
    {
        id:nanoid(),
        title: 'Bathrooms',
        picture:'https://assets.disqav.com/images/shower.png'
    },
    {
        id:nanoid(),
        title: 'Area Size',
        picture:'https://assets.disqav.com/images/square.png'
    },
    {
        id:nanoid(),
        title: 'Garages',
        picture:'https://assets.disqav.com/images/garages.png'
    },

]

export default options