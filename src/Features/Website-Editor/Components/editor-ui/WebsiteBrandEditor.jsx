import Brandcolors from '../brand/BrandColors';
import FontsSelector from '@/Features/Website-Editor/Components/brand/Fonts';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs"
import { useState } from 'react';



export default function WebsiteBrandEditor(){
    const [activeTab, setActiveTab] = useState('colors')

    return(
        <>
    <Tabs defaultValue={activeTab} value={activeTab} onValueChange={(value)=> setActiveTab(value)} className="w-full">
      <TabsList className="w-full">
        <TabsTrigger value="colors" className="font-figtree cursor-pointer font-medium text-sm">Colors</TabsTrigger>
        <TabsTrigger value="fonts" className="font-figtree cursor-pointer font-medium text-sm">Fonts</TabsTrigger>
      </TabsList>
      <TabsContent value="colors">
        <Card className="w-full">
          <CardHeader>
            <CardTitle className="font-figtree text-base font-medium">Brand Colors</CardTitle>
            <CardDescription className="font-figtree text-sm">Edit Your Website's Brand Colors</CardDescription>
          </CardHeader>
          <CardContent className="text-sm text-muted-foreground">
            <Brandcolors />
          </CardContent>
        </Card>
      </TabsContent>
      <TabsContent value="fonts">
        <Card>
          <CardHeader>
            <CardTitle>Brand Fonts</CardTitle>
            <CardDescription>Edit Your Website's Brand Fonts</CardDescription>
          </CardHeader>
          <CardContent className="text-sm text-muted-foreground">
            <FontsSelector />
          </CardContent>
        </Card>
      </TabsContent>
    </Tabs>
        </>
    )
}

