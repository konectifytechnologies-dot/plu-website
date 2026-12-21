
import { IconClick,IconPhotoFilled, IconTrash, IconX } from "@tabler/icons-react";
import ChangeImage from "@/Features/Sections/Editor/Components/ChangeImage";
import { Button } from "@/components/ui/button";
import { ImagePickerModal } from "@/Features/Sections/Editor/Components/ImagePickerModal";
import { Image, Trash2 } from "lucide-react";

export default function ProductPictures({values,setFieldValue,handleBlur, title='Product'}) {
  const pictures = values.pictures || [];

  const addPicture = (value) => {
    const pic = value.file_path ? value.file_path : value
    setFieldValue("pictures", [...pictures, pic]);
  };

  const updatePicture = (index, value) => {
    const updated = [...pictures];
    updated[index] = value;
    setFieldValue("pictures", updated);
  };

  const removePicture = (index) => {
    setFieldValue(
      "pictures",
      pictures.filter((_, i) => i !== index)
    );
  };

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-4">
          {pictures.map((img, idx) => (
              <div key={idx} className="relative aspect-square rounded-lg overflow-hidden border border-gray-200 group">
                  <img src={img} alt="Product preview" className="w-full h-full object-cover" />
                    <button
                      type="button"
                      onClick={() => removePicture(idx)}
                      className="absolute top-1 right-1 bg-red-600 text-white p-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      <Trash2 className="w-4 h-4" />
                </button>
              </div>
          ))}
          <ImagePickerModal handleSelect={(file)=> addPicture(file)}>
              <label className="border-2 font-figtree border-dashed border-gray-300 rounded-lg aspect-square flex flex-col items-center justify-center cursor-pointer hover:border-indigo-500 transition-colors">
                  <Image className="w-6 h-6 text-gray-400 mb-1" />
                  <span className="text-xs text-gray-500">Add Image</span>
              </label>
          </ImagePickerModal>
      </div>

      {/*<div>
        <div className="py-2">
            <h6 className="font-figtree font-medium text-lg">Additional Pictures</h6>
            <p className="font-figtree font-medium text-sm">Add more pictures for this {title}</p>
        </div>
        <ChangeImage handleSelect={(file)=> addPicture(file)}>
           <div className="flex cursor-pointer flex-col gap-2 border border-dashed rounded-xl bg-white-light py-4 md:py-8 border-input">
                <div className="flex flex-col items-center justify-center px-4 py-6 text-center">
                    <IconPhotoFilled size={100}  className="opacity-60" />
                    <p className="mb-1.5 text-sm font-medium">Select A Picture</p>
                    <p className="text-muted-foreground text-xs">SVG, PNG, JPEG, JPG or GIF (max. 4 MB)</p>
                    <p className="flex items-center gap-2 border border-primary rounded-full py-2 px-8 font-text font-medium my-4 hover:bg-white transition-all duration-200">
                       <IconClick /> <span>Select Picture</span>
                    </p>
                </div>
            </div>
        </ChangeImage>
      </div>
      <h6 className="font-figtree font-medium text-sm">Pictures</h6>
      <div className="grid grid-cols-4 gap-2">
            {pictures.map((picture, index) => (
                <div key={index} className="space-y-2 border p-3 rounded">
                    <div className="relative w-full h-48">
                        <div className="absolute top-0 right-0 m-2 z-10 ">
                            <button type="button" onClick={() => removePicture(index)} className="rounded-sm flex items-center gap-2 cursor-pointer font-figtree text-sm py-1 px-2 text-white bg-destructive" ><IconTrash />Remove</button>
                        </div>
                        {picture && (
                            <img
                                src={picture}
                                alt={`Picture ${index + 1}`}
                                className="absolute w-full h-full rounded-md object-cover"
                            />
                        )}
                    </div>
                </div>
            ))}
      </div>*/}
    </div>
  );
}