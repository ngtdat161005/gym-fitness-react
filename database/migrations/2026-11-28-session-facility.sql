-- Run once against an existing gym_fitness database. Existing sessions stay unassigned.
USE gym_fitness;
ALTER TABLE class_sessions ADD COLUMN facility VARCHAR(20) NULL AFTER trainer_id;
