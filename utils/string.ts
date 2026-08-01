/**
 * 从日期字符串中提取"日"
 *
 * Example:
 * "Aug 12, 2026" -> "12"
 * "Jan 01, 2027" -> "01"
 */
export function getDayFromDateString(dateStr: string): string {
    const firstPart = dateStr.split(',')[0] ?? '';
    const parts = firstPart.trim().split(' ');

    return parts[1] ?? '';
}