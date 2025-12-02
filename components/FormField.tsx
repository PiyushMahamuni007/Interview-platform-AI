import React from 'react'
import {Button} from "@/components/ui/button";
import {FormControl, FormDescription, FormItem, FormLabel, FormMessage} from "@/components/ui/form";
import {Input} from "@/components/ui/input";
import {Controller, FieldValues, Path} from "react-hook-form";
import {Control} from "node:child_process";




interface FormFieldProps<T extends  FieldValues>{
    control : Control<T>;
    name: Path<T>;
    label: string;
    placeholder?: string;
    type?: 'text' | 'email' | 'password' | 'file';
}

const FormField = ({control,name,label,placeholder,type ="text"}) => (
    <Controller
        control={control}
        name={name}
        render={({ field }) => (
            <FormItem>
                <FormLabel className='label'>{label}</FormLabel>
                <FormControl>
                    <Input className="input" placeholder={placeholder}
                           type={type} {...field} />
                </FormControl>
                <FormMessage />
            </FormItem>
        )}
    />
)
export default FormField
