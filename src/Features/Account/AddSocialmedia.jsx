import Socialmediadropdown from "../Sections/Editor/Templates/Team/Socialmediadropdown";
import { useState, useRef } from "react";
import { useSetState } from "@mantine/hooks";
import { useFormik } from "formik";
import { TextInput, Space } from "@mantine/core";
import { IconLink } from '@tabler/icons-react';
import Submitbtn from "@/components/reusable/submitbtn";
import icons from "@/utils/icons";
import { sendFormData } from "@/utils/utilFns";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import Notiflix from "notiflix";

export default function Addsocialmedia(){
    const queryClient = useQueryClient();
    const [state, setState] = useSetState({ name: '', link:'', icon:''})

    const {mutateAsync:addSocialmediaMutation, isPending:pending} = useMutation({
        mutationFn:(values)=>sendFormData({linkID:values.id, link:values.link}, '/api/post/socialmedia', 'POST'),
        onSuccess:(data)=>{
            console.log(data);
            if(data.code === 3){
                Notiflix.Notify.failure(`${data.error}`, {position: 'center-top'});
            }else{
                Notiflix.Notify.success(`${data.message}`, {position: 'center-top'});
                formik.resetForm()
                setState({ name: '', link:'', icon:''})
                queryClient.invalidateQueries(['socialmedia']); 
            }
        }
    })


    const formik = useFormik({
        initialValues:{
            id:'',
            link:'',
        },
        onSubmit:addSocialmediaMutation
    });
    return(
        <>
            <form action="#" onSubmit={formik.handleSubmit}>
                <Socialmediadropdown link={state.name} setLink={setState} formik={formik} /> 
                <Space h="md" />
                <TextInput label="Social Media link" leftSection={<IconLink size={18} stroke={1.2}/>}  value={formik.values.link} {...formik.getFieldProps('link')}/>
                <Space h="md" />
                <Submitbtn text="Add Social Media" fullwidth={false} size="md" icon={icons.add} loading={pending} />
            </form>
        </>
    )
}