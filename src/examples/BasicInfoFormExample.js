import React from "react";
import { Formik } from "formik";
import * as Yup from "yup";
import { Row, Button } from "reactstrap";
import {
  TextField,
  SelectField,
  MultiSelectField,
  TextAreaField,
  FileField,
} from "../components/form/Fields";

const schema = Yup.object().shape({
  sku: Yup.string().required(),
  name: Yup.string().required(),
  brand: Yup.string().required(),
  outlets: Yup.array().min(1),
  description: Yup.string().required(),
});

export default function BasicInfoFormExample() {
  return (
    <Formik
      initialValues={{
        sku: "",
        name: "",
        brand: "",
        outlets: [],
        description: "",
        thumbnail: null,
      }}
      validationSchema={schema}
      onSubmit={(values) => console.log(values)}
    >
      {(formik) => (
        <>
          <Row>
            <TextField formik={formik} name="sku" label="SKU" />
            <TextField formik={formik} name="name" label="Name" />

            <SelectField
              formik={formik}
              name="brand"
              label="Brand"
              options={[
                { value: "nike", label: "Nike" },
                { value: "adidas", label: "Adidas" },
              ]}
            />

            <MultiSelectField
              formik={formik}
              name="outlets"
              label="Outlets"
              options={[
                { value: "1", label: "Outlet 1" },
                { value: "2", label: "Outlet 2" },
              ]}
            />

            <FileField formik={formik} name="thumbnail" label="Thumbnail" />

            <TextAreaField
              formik={formik}
              name="description"
              label="Description"
            />
          </Row>

          <Button color="primary" onClick={formik.handleSubmit}>
            Submit
          </Button>
        </>
      )}
    </Formik>
  );
}
