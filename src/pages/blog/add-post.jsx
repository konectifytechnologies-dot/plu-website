import { SidebarInset, SidebarProvider, SidebarContent, Sidebar, SidebarHeader } from "@/components/ui/sidebar"
import { useEffect, useState } from "react"
import { useQuery, useQueryClient } from "@tanstack/react-query"
import Notiflix from "notiflix"
import useQueryParams from "@/hooks/useSearchParams"
import axios from "@/lib/axios" 
import { Formik, Form } from "formik";
import AddPostForm from "@/Features/Apps/Blog/Components/AddPostForm"




export default function AddPost() { 
    const { params, updateParams, removeParams, } = useQueryParams();
    const queryClient = useQueryClient()
    const [content, setContent] = useState('<p></p>');
    const [loading, setLoading] = useState(false)
    const [initialValues, setInitialValues] = useState({
        category: '',
        category_id:'',
        title:'',
        snippet:'',
        picture: '',
        content:'<p></p>',
    })


    const { data: fonts } = useQuery({
        queryKey: ['GLOBAL_FONTS'],
        queryFn: async () => {
            const { data } = await axios.get(`/api/v2/global/fonts`)
            return data;
        },
        initialData: () => { return queryClient.getQueryData(['GLOBAL_FONTS']); }
    });


    const { data: post, isPending, isLoading, isError, error } = useQuery({
        queryKey: ['SINGLE_ARTICLE', { id: params?.article }],
        queryFn: async () => {
            const { data } = await axios.get(`/api/v2/article/${params?.article}`)
            return data;
        },
        enabled: !!params?.article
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

    useEffect(() => {
        if (params?.article && post) {
            setInitialValues({
                category: post.category,
                category_id:post.category_id,
                title:post.title,
                snippet:post.snippet,
                picture: post.picture,
                content:post.content,
            })
        }
        if (fonts) {
            fonts.forEach(loadFont);
        }
    }, [params?.article, post, fonts])




    const publishArticle = async (values, {resetForm}) => {
        try {
            setLoading(true);
            const url = params?.article ? `/api/v2/article/edit/${params?.article}` : `/api/v2/article/create/${params?.siteid}`;
            const method = params?.article ? 'patch' : 'post';
            const { data } = await axios({ method, url, data: values });
            console.log(data);
            if (data.code === 3) {
                setLoading(false)
                Notiflix.Notify.failure(`${data.error}`, { position: 'center-top' })
            } else {
                setLoading(false)
                Notiflix.Notify.success(`${data.message}`, { position: 'center-top' })
                params?.article ? queryClient.invalidateQueries(['SINGLE_ARTICLE', { id: params?.article }]) : resetForm();
            }



        } catch (error) {
            console.log(error.message)
        } 
    }





    return (
        <>
            <SidebarProvider style={{ "--sidebar-width": "350px" }}>
                {/*<SidebarRight tags={tags} setTags={setTags} coverImage={coverImage} setCoverImage={setCoverImage}/>*/}
                <SidebarInset>
                    <Formik
                        initialValues={initialValues}
                        onSubmit={publishArticle}
                        enableReinitialize
                    >
                        {({submitForm,values,setFieldValue,touched,handleChange,handleBlur,isSubmitting})=> (
                            <Form>
                                <AddPostForm values={values} loading={loading} submitForm={submitForm} setFieldValue={setFieldValue} handleChange={handleChange} handleBlur={handleBlur} />
                            </Form>
                        )}

                    </Formik>
                </SidebarInset>
            </SidebarProvider>
        </>
    )
}
