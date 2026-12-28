import { appendFileSync } from 'node:fs'

const team = 'team_XlKdoQLCLOaHFIGh0cZ5SJuv'
const name = 'awesome-rattle'
const domain = 'awesome-rattle.ashutosh.pw'
const token = process.env.VERCEL_TOKEN
if (!token) throw Error('Add VERCEL_TOKEN under Settings → Secrets and variables → Actions, then rerun Deploy.')

async function api(path, body, optional = false) {
  const response = await fetch('https://api.vercel.com/' + path + '?teamId=' + team, {
    method: body ? 'POST' : 'GET',
    headers: { Authorization: 'Bearer ' + token, 'Content-Type': 'application/json' },
    body: body ? JSON.stringify(body) : undefined,
    signal: AbortSignal.timeout(30000)
  })
  if (optional && response.status === 404) return null
  const data = await response.json()
  if (!response.ok) throw Error(path + ' HTTP ' + response.status + ' ' + data.error?.code)
  return data
}

const production = process.env.GITHUB_REF === 'refs/heads/main' && process.env.GITHUB_EVENT_NAME !== 'pull_request'
let project = await api('v9/projects/' + name, undefined, true)
if (!project && production) project = await api('v11/projects', { name, framework: null })
if (project?.name !== name || project.accountId !== team || !/^prj_[a-zA-Z0-9]+$/.test(project.id)) {
  throw Error('Expected awesome-rattle in the configured team. Run Deploy on main first.')
}
if (project.rootDirectory || (project.link && project.link.repo !== name)) throw Error('Check project root and Git linkage')
console.log('Vercel project', project.id)
if (process.argv[2] === 'domain') {
  if (!production) throw Error('Production only')
  const path = 'projects/' + project.id + '/domains'
  const binding = await api('v9/' + path + '/' + domain, undefined, true) ?? await api('v10/' + path, { name: domain })
  if (binding.name !== domain || binding.redirect || binding.gitBranch) throw Error('Check production domain settings')
  console.log(domain, 'verified:', binding.verified)
  const config = await api('v6/domains/' + domain + '/config')
  console.log('Recommended CNAME', JSON.stringify(config.recommendedCNAME), 'misconfigured:', config.misconfigured)
  if (!binding.verified) throw Error('Domain ownership verification required')
} else {
  appendFileSync(process.env.GITHUB_OUTPUT, 'id=' + project.id + '\n')
}
