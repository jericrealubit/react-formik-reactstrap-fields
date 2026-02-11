import React from "react";
import { Col, Label, Input, FormFeedback } from "reactstrap";

export const TextField = ({ formik, name, label, col = 6, ...props }) => (
  <Col md={col} className="mb-3">
    <Label className="form-label">{label}</Label>
    <Input
      name={name}
      value={formik.values[name]}
      onChange={formik.handleChange}
      invalid={formik.touched[name] && !!formik.errors[name]}
      {...props}
    />
    <FormFeedback>{formik.errors[name]}</FormFeedback>
  </Col>
);

export const SelectField = ({
  formik,
  name,
  label,
  options = [],
  col = 6,
  placeholder = `Select ${label}`,
  ...props
}) => (
  <Col md={col} className="mb-3">
    <Label className="form-label">{label}</Label>
    <Input
      type="select"
      name={name}
      value={formik.values[name]}
      onChange={formik.handleChange}
      invalid={formik.touched[name] && !!formik.errors[name]}
      {...props}
    >
      <option value="">{placeholder}</option>
      {options.map((opt) => (
        <option key={opt.value} value={opt.value}>
          {opt.label}
        </option>
      ))}
    </Input>
    <FormFeedback>{formik.errors[name]}</FormFeedback>
  </Col>
);

export const MultiSelectField = ({
  formik,
  name,
  label,
  options = [],
  col = 6,
}) => (
  <Col md={col} className="mb-3">
    <Label className="form-label">{label}</Label>
    <Input
      type="select"
      name={name}
      multiple
      value={formik.values[name]}
      onChange={(e) => {
        const selected = Array.from(e.target.selectedOptions, (o) => o.value);
        formik.setFieldValue(name, selected);
      }}
      invalid={formik.touched[name] && !!formik.errors[name]}
    >
      {options.map((opt) => (
        <option key={opt.value} value={opt.value}>
          {opt.label}
        </option>
      ))}
    </Input>
    <FormFeedback>{formik.errors[name]}</FormFeedback>
  </Col>
);

export const TextAreaField = ({ formik, name, label, col = 12 }) => (
  <Col md={col} className="mb-3">
    <Label className="form-label">{label}</Label>
    <Input
      type="textarea"
      rows="4"
      name={name}
      value={formik.values[name]}
      onChange={formik.handleChange}
      invalid={formik.touched[name] && !!formik.errors[name]}
    />
    <FormFeedback>{formik.errors[name]}</FormFeedback>
  </Col>
);

export const FileField = ({ formik, name, label, col = 6 }) => (
  <Col md={col} className="mb-3">
    <Label className="form-label">{label}</Label>
    <Input
      type="file"
      name={name}
      accept="image/*"
      onChange={(e) => formik.setFieldValue(name, e.target.files[0])}
    />

    {formik.values[name] && (
      <div className="mt-2">
        <img
          src={URL.createObjectURL(formik.values[name])}
          alt="Preview"
          style={{ width: 120, height: "auto", borderRadius: 6 }}
        />
      </div>
    )}
  </Col>
);
