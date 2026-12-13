import { readFile } from "node:fs/promises"
import { join } from "node:path"
import { downloadZip } from "client-zip"
import { designSkills, skillPackageFiles } from "@/lib/design-skills"

export const dynamic = "force-static"
export const dynamicParams = false

export function generateStaticParams(): { bundle: string }[] {
  return ["skills", ...designSkills.map((skill) => skill.name)].map((name) => ({
    bundle: name + ".zip",
  }))
}

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ bundle: string }> }
): Promise<Response> {
  const { bundle } = await params
  const selected = designSkills.filter(
    (skill) => bundle === "skills.zip" || bundle === skill.name + ".zip"
  )
  if (!selected.length) return new Response(null, { status: 404 })

  const files = await Promise.all(
    selected.flatMap((skill) =>
      skillPackageFiles.map(async (file) => ({
        name: skill.name + "/" + file,
        input: await readFile(join(process.cwd(), "skills", skill.name, file)),
      }))
    )
  )
  const archive = downloadZip(files)
  archive.headers.set("Content-Disposition", `attachment; filename="${bundle}"`)
  return archive
}
