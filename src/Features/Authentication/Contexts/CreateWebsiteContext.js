import { useContext, useEffect, createContext } from "react";
import { randomId, useLocalStorage } from "@mantine/hooks";
import { useQueryState, parseAsInteger, parseAsBoolean, parseAsString } from "nuqs";
import Categoriesdropdown from "../Components/Create/Categoriesdropdown";
import Websitename from "../Components/Create/Websitename";
import Domain from "../Components/Create/Domain";
import WebsitePages from "../Components/Create/WebsitePages";
import { getfonts } from "@/utils/utilFns";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import WebsiteFonts from "../Components/Create/WebsiteFonts";
import WebsiteColors from "../Components/Create/WebsiteColors";
import WebsiteLogo from "../Components/Create/WebsiteLogo";


const CreateWebsiteContext = createContext(undefined);

export const useCreateWebsiteFormContext = () => {
    const context = useContext(CreateWebsiteContext);
    if (!context) {
      throw new Error("useFormContext must be used within a CreateWebsiteContextProvider");
    }
    return context;
};

export const CreateWebsiteContextProvider = ({ children }) => {
    const queryClient = useQueryClient()
    const [currentStep, setCurrentStep] = useQueryState('currentstep', parseAsInteger.withDefault(1))
    const [categoryid, setCategoryId] = useQueryState('categoryid', parseAsString)
    const [url, setUrl] = useQueryState('url', parseAsString)
    const [hasDomain, setHasDomain] = useQueryState('hasdomain', parseAsBoolean.withDefault(false))
    const [available, setAvailable] = useQueryState('isDomainAvailable', parseAsBoolean.withDefault(false));
    const steps = [
            { id: "categories", title:"Select Industry", img:"/categories.jpg", description:"What Industry does your business belong to, Select below", component: Categoriesdropdown},
            { id: "websitename", title:"Website name", description:"Give your website a name", img:"/website.jpg", component: Websitename },
            { id: "pages", title:"Website Pages", description:"Here are default website pages to get started with",  img:"/pages.jpg",component: WebsitePages},
            { id: "fonts",  title:"Website Fonts", description:"Select fonts for your website", img:"/fonts.jpg",component: WebsiteFonts },
            { id: "finish", title:"Website Colors", description:"Add your brand colors", img:"/colors.jpg", component: WebsiteColors },
    ];

    const currentIndex = currentStep - 1;
    const currentComponent = steps[currentIndex]
    const StepComponent = currentComponent.component;
    

    const [data, setData, removeValue] = useLocalStorage({
      key: "websiteData",
      defaultValue: {
        category:'',
        websitename:'',
        domain_name:'',
        logo:null, 
        pages:[
          {id:randomId(), name:'Home', editable:false, type:'text'},
          {id:randomId(), name:'About us', editable:true, type:'text'},
          {id:randomId(), name:'Our Services', editable:true, type:'text'},
          {id:randomId(), name:'Contact Us', editable:true, type:'text'}
        ],
        fonts:[
          {id:randomId(), font_name:'Poppins-Bold', for:'headers'},
          {id:randomId(), font_name:'Montserrat-Regular', for:'text'}
        ],
        brandcolors:[
          {id:randomId(), color_variant:'primary', hex_value:''},
          {id:randomId(), color_variant:'secondary', hex_value:''},
          {id:randomId(), color_variant:'accent', hex_value:''}
        ]
      },
    });
  
    const updateData = (field, value) => {
      setData({ ...data, [field]: value });
    };

    const editPage = (id, updatedFields) => {
      setData((prevData) => ({
        ...prevData,
        pages: prevData.pages.map((page) =>
          page.id === id ? { ...page, ...updatedFields } : page
        ),
      }));
    };

    const deletePage = (id) => {
      setData((prevData) => ({
        ...prevData,
        pages: prevData.pages.filter((page) => page.id !== id),
      }));
    };

    const addPage = (newPageData = {}) => {
      const defaultPage = {
        id: randomId(),
        name: "",
        editable: true,
        type: "input", // start in "input" mode for inline editing
      };
      setData((prevData) => ({
        ...prevData,
        pages: [...prevData.pages, { ...defaultPage, ...newPageData }],
      }));
    };

    const addBrandColor = (newColorData = {}) => {
      const variant = data.brandcolors.length + 1;
      const newColor = {
        id:randomId(), color_variant:'color'+variant, hex_value:''
      };
      setData((prevData) => ({
        ...prevData,
        brandcolors: [...prevData.brandcolors, newColor],
      }));
    };

    

    const handleFontChange = (forType, newFontName) => {
      const updatedFonts = data.fonts.map((font) =>
        font.for === forType ? { ...font, font_name: newFontName } : font
      );
      updateData("fonts", updatedFonts);
    };

    const handleColorChange = (variant, newColor) => {
      const updatedColors = data.brandcolors.map((color) =>
        color.color_variant === variant ? { ...color, hex_value: newColor } : color
      );
      updateData("brandcolors", updatedColors);
    };

    const deleteColor = (id) => {
      setData((prevData) => ({
        ...prevData,
        brandcolors: prevData.brandcolors.filter((color) => color.id !== id),
      }));
    };

    const {data:fonts} = useQuery({
      queryKey:['all-fonts'], 
      queryFn:getfonts,
      initialData:()=>{return queryClient.getQueryData(['all-fonts']);}
    });

    const loadFont = (font) => {
      const fontId = `font-${font.font_name}`;
      if (!document.getElementById(fontId)) {
        const styleTag = document.createElement('style');
        styleTag.id = fontId;
        styleTag.innerHTML = `
          @font-face {
            font-family: '${font.font_name}';
            src: url('${font.font_path}') format('woff2');
            font-display: swap;
          }
        `;
        document.head.appendChild(styleTag);
      }
  };

    useEffect(()=> {
      if(fonts){
        fonts.forEach(loadFont); 
      }
    },[fonts])

    const contextValue = {
        data, 
        updateData, 
        currentStep, 
        setCurrentStep,
        steps,
        currentComponent,
        StepComponent,
        categoryid, 
        setCategoryId,
        hasDomain,
        url,
        setHasDomain,
        setUrl,
        available,
        setAvailable,
        addPage,
        deletePage,
        editPage,
        fonts,
        handleFontChange,
        handleColorChange,
        removeValue,
        addBrandColor,
        deleteColor
    }
  
    return (
      <CreateWebsiteContext.Provider value={contextValue}>
        {children}
      </CreateWebsiteContext.Provider>
    );
  };