"use client";
import NumberField from "@atomic/atoms/Forms/numberfield/NumberField.component";
import React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

const schema = z.object({
  count: z.number().min(1).max(100),
});
type FormData = z.infer<typeof schema>;

const BlogsPage = () => {
  const {
    handleSubmit,
    register,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
  });

  return (
    <div>
      <NumberField />
    </div>
  );
};

export default BlogsPage;
