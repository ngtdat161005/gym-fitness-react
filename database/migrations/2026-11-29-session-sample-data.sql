-- Chay 1 lan tren database gym_fitness da co san (phpMyAdmin > tab SQL).
-- Muc dich: dua 36 buoi tap mau ve dung quy tac cua trang admin.
--   1. Gan co so cho cac buoi chua co (facility dang la NULL).
--      Theo thu: T2/T5 Quan 1 | T3/T6/CN Quan 7 | T4/T7 Thu Duc
--   2. Buoi Yoga thu Nam bat dau 07:30 -> doi thanh 07:00,
--      vi admin chi duoc chon gio tron (07:00, 08:00, ...).
-- Database moi import tu gym_fitness.sql da co san 2 thay doi nay.
USE gym_fitness;

-- DAYOFWEEK: 1 = Chu nhat, 2 = Thu hai, ..., 7 = Thu bay
UPDATE class_sessions
SET facility = CASE DAYOFWEEK(starts_at)
    WHEN 2 THEN 'district-1'
    WHEN 5 THEN 'district-1'
    WHEN 4 THEN 'thu-duc'
    WHEN 7 THEN 'thu-duc'
    ELSE 'district-7'
END
WHERE facility IS NULL;

UPDATE class_sessions
SET starts_at = starts_at - INTERVAL 30 MINUTE,
    ends_at   = ends_at   - INTERVAL 30 MINUTE
WHERE MINUTE(starts_at) = 30;

-- Kiem tra: hai cau duoi deu phai tra ve 0
SELECT COUNT(*) AS sessions_without_facility FROM class_sessions WHERE facility IS NULL;
SELECT COUNT(*) AS sessions_not_on_the_hour FROM class_sessions WHERE MINUTE(starts_at) <> 0;
