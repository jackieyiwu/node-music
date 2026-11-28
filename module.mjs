// @ts-check
import { appRoot } from "@prisma/composer";
import nzwsJsService from "./service.mjs";

export default appRoot("nervous-beige-goose", ({ provision }) => {
  provision(nzwsJsService, { id: "nzwsjs" });
});
