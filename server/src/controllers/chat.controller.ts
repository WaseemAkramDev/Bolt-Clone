import { Request, Response } from "express";
import { askModelForProjectType } from "../utils/models.utils";
import { PROJECT_TYPE } from "../types/project.type";
import { ReactBaseFileTree } from "../constants/react.constant";

export const getTemplate = async (req: Request, res: Response) => {
  const { prompt } = req.body;
  const response = await askModelForProjectType(prompt);
  if (response.choice == PROJECT_TYPE.REACT) {
    res.status(200).json(ReactBaseFileTree);
  }
};
