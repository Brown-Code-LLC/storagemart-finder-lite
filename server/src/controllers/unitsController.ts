import type { Request, Response } from "express";
import { query } from "../config/db.js";

export async function reserveUnit(req: Request, res: Response): Promise<void> {
  try {
    const { id } = req.params;

    if (typeof id !== "string" || !/^\d+$/.test(id)) {
      res.status(400).json({ error: "Unit id must be a number" });
      return;
    }

    const found = await query("SELECT * FROM units WHERE id = $1", [id]);

    if (found.rows.length === 0) {
      res.status(404).json({ error: "Unit not found" });
      return;
    }

    if (!found.rows[0].available) {
      res.status(409).json({ error: "Unit is already reserved" });
      return;
    }

    const result = await query(
      "UPDATE units SET available = false WHERE id = $1 RETURNING *",
      [id],
    );

    res.status(200).json({
      message: "Unit reserved successfully",
      data: result.rows[0],
    });
  } catch (error) {
    console.error("Error reserving unit ", error);
    res.status(500).json({
      error: "Internal Server Error",
    });
  }
}

export async function getUnits(req: Request, res: Response): Promise<void> {
  try {
    const { facility_id, available, size } = req.query;

    const conditions: string[] = [];
    const values: string[] = [];

    if (typeof facility_id === "string" && facility_id.trim() !== "") {
      values.push(facility_id.trim());
      conditions.push(`facility_id = $${values.length}`);
    }

    if (typeof available === "string" && available.trim() !== "") {
      values.push(available.trim());
      conditions.push(`available = $${values.length}`);
    }

    if (typeof size === "string" && size.trim() !== "") {
      values.push(size.trim());
      conditions.push(`size ILIKE $${values.length}`);
    }

    const where =
      conditions.length > 0 ? ` WHERE ${conditions.join(" AND ")}` : "";

    const result = await query(`SELECT * FROM units${where}`, values);
    res.status(200).json({
      message: "Successfully retrieved all units",
      data: result.rows,
    });
  } catch (error) {
    console.error("Error retrieving units ", error);
    res.status(500).json({
      error: "Internal Server Error",
    });
  }
}
