"use client";

import SwaggerUI from "swagger-ui-react";
import "swagger-ui-react/swagger-ui.css";

const APIDocumentation = () => {
  return <SwaggerUI url={"swagger.json"} />;
};

export default APIDocumentation;
