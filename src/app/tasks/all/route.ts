import { NextResponse } from "next/server";
import { headers } from "next/headers";
import { auth } from "@/lib/auth";
import { db } from "@/db";
import { tasks } from "@/db/schema";

export async function GET() {
    // const requestHeaders = await headers();
    //
    // const apiKey = requestHeaders.get("authorization");
    //
    // if (apiKey !== `Bearer Hi`) {
    //     return NextResponse.json(
    //         { error: "Unauthorized" },
    //         { status: 401 }
    //     );
    // }
    //
    try {
        const allTasks = await db.select().from(tasks);

        if (allTasks.length === 0) {
            return new NextResponse("", {
                headers: {
                    "Content-Type": "text/csv; charset=utf-8",
                },
            });
        }

        const columns = Object.keys(allTasks[0]);

        const escapeCSV = (value: unknown) => {
            if (value === null || value === undefined) return "";

            const str = String(value);

            return `"${str.replace(/"/g, '""')}"`;
        };

        const csv = [
            columns.map(escapeCSV).join(","),
            ...allTasks.map(task =>
                columns
                    .map(column =>
                        escapeCSV(task[column as keyof typeof task])
                    )
                    .join(",")
            ),
        ].join("\r\n");

        return new NextResponse(csv, {
            headers: {
                "Content-Type": "text/csv; charset=utf-8",
                "Content-Disposition": 'attachment; filename="tasks.csv"',
            },
        });

    } catch (error) {
        console.error("Failed to export tasks:", error);

        return NextResponse.json(
            { error: "Internal Server Error" },
            { status: 500 }
        );
    }
}
