// "use client";
// import React from "react";
// import RadioButton from "@atomic/atoms/Forms/radiobutton/RadioButton.component";
// import Textfield from "@atomic/atoms/Forms/textfield/Textfield.component";
// import IconButton from "@atomic/atoms/IconButton/IconButton.component";
// import Tags from "@atomic/molecules/Tags.molecules";
// import Thumbnail from "@atomic/molecules/Thumbnail.molecules";
// import Actionbar from "@atomic/organism/Actionbar/Actionbar.component";
// import { faSave } from "@fortawesome/pro-solid-svg-icons";
// import { zodResolver } from "@hookform/resolvers/zod";
// import { CONTENT_ACCESS } from "data/access";
// import { FormProvider, useForm } from "react-hook-form";
// import { z } from "zod";
// import { useMutation } from "@apollo/client";
// import { CREATE_PROJECT } from "@graphql/tasks.graphql";
// import { formatISO } from "date-fns";
// import { useParams } from "next/navigation";
// import { SpaceAccessEnum } from "@type/graphql";
// import useNavigation from "hooks/useNavigation";

// const projectSchema = z.object({
//   name: z.string().nonempty(),
//   key: z.string().nonempty(),
//   type: z.string().nonempty(),
//   cover: z.string().nonempty(),
//   thumbnail: z.string().nonempty(),
//   tags: z.array(z.string()),
//   access: z.string().nonempty(),
// });
// type TProject = z.infer<typeof projectSchema>;
// const projectDefault: TProject = {
//   name: "",
//   key: "",
//   type: "",
//   cover: "",
//   thumbnail: "",
//   tags: [],
//   access: "",
// };
// const TaskForm = () => {
//   const { space, room } = useParams<Params>();
//   const navigate = useNavigation();
//   const hookForms = useForm({
//     resolver: zodResolver(projectSchema),
//     defaultValues: projectDefault,
//   });
//   const { watch, setValue } = hookForms;

//   const [createProject] = useMutation(CREATE_PROJECT);

//   const onSubmit = (data: TProject) => {
//     createProject({
//       variables: {
//         input: {
//           name: data.name,
//           projectKey: {
//             key: data.key,
//             startFrom: 0,
//           },
//           access: data.access as SpaceAccessEnum,
//           type: data.type,
//           cover: data.cover,
//           thumbnail: data.thumbnail,
//           space: space,
//           room: room !== "room" ? room : undefined,
//         },
//       },
//     });
//   };
//   const onError = (error: any) => {
//     console.error(error);
//   };
//   return (
//     <FormProvider {...hookForms}>
//       <Actionbar title="Create Project" onCustomBack={() => navigate.back()}>
//         <IconButton
//           icon={faSave}
//           variant="outline"
//           onClick={hookForms.handleSubmit(onSubmit, onError)}
//         />
//       </Actionbar>
//       <section className="p-8">
//         <Textfield label="Project Name" className="mb-8" name="name" />
//         <div className="columns-2 mb-8">
//           <Textfield label="Project Key" name="key" />
//           <Textfield label="Type" name="type" />
//         </div>
//         <div className="columns-2 mb-8">
//           <Thumbnail
//             title="Cover"
//             subtitle="Recommended ratio 4:3"
//             thumbnail={watch("cover")}
//             onUpload={(url) => setValue("cover", url)}
//             onRemove={() => setValue("cover", "")}
//           />
//           <Thumbnail
//             title="Thumbnail"
//             subtitle="Recommended ratio 16:9"
//             thumbnail={watch("thumbnail")}
//             onUpload={(url) => setValue("thumbnail", url)}
//             onRemove={() => setValue("thumbnail", "")}
//           />
//         </div>
//         <div className="mb-4">
//           <Tags
//             tags={watch("tags")}
//             onChange={(tags) => setValue("tags", tags)}
//           />
//         </div>
//         <fieldset>
//           <p className="text-sm mb-2">Access</p>
//           <RadioButton
//             size={10}
//             options={CONTENT_ACCESS}
//             name="access"
//             selected={watch("access")}
//             onChange={(e) => setValue("access", e.target.value)}
//           />
//         </fieldset>
//       </section>
//     </FormProvider>
//   );
// };

// export default TaskForm;
