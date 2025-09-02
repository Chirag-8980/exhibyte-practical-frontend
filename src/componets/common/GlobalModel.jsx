import { Button, Modal } from "flowbite-react";
import { useFormik } from "formik";
import { useContext, useEffect } from "react";
import * as Yup from "yup";
import { GlobalContext } from "../../context/CreateContext";

const GlobalModel = () => {
  const { model, showModel, hideModel, createTask, updateTask } =
    useContext(GlobalContext);

  const {
    values,
    setValues,
    handleChange,
    handleBlur,
    handleSubmit,
    handleReset,
    errors,
    touched,
  } = useFormik({
    validationSchema: Yup.object().shape({
      title: Yup.string().required("Title is required"),
    }),
    initialValues: {
      title: "",
      description: "",
    },
    onSubmit: (values) => {
      if (model.data) {
        updateTask(model.data._id, values);
      } else {
        createTask(values);
      }
      hideModel();
      handleReset();
      return;
    },
  });

  useEffect(() => {
    if (model.data) {
      setValues({
        title: model.data.title,
        description: model.data.description,
      });
    }
  }, [model.data]);
  return (
    <Modal show={model.show} onClose={hideModel}>
      <Modal.Header>{model.data ? "Edit Task" : "Add New Task"}</Modal.Header>
      <Modal.Body>
        <div className="">
          <input
            className="w-full rounded-lg"
            type="text"
            name="title"
            placeholder="Enter task name"
            value={values.title}
            onChange={handleChange}
            onBlur={handleBlur}
          />
          {touched.title && errors.title ? (
            <p className="text-red-500 text-sm">{errors.title}</p>
          ) : null}
        </div>
        <div className="mt-2">
          <textarea
            className="w-full rounded-lg"
            type="text"
            name="description"
            placeholder="Enter task description"
            value={values.description}
            onChange={handleChange}
            onBlur={handleBlur}
          />
          {touched.description && errors.description ? (
            <p className="text-red-500 text-sm">{errors.description}</p>
          ) : null}
        </div>
      </Modal.Body>
      <Modal.Footer>
        <Button onClick={handleSubmit}>Done</Button>
        <Button
          color="gray"
          onClick={() => {
            hideModel();
            handleReset();
          }}
        >
          Cancel
        </Button>
      </Modal.Footer>
    </Modal>
  );
};

export default GlobalModel;
