import { Cable, Lock, Network, Scaling, Terminal } from 'lucide-react'
import { base } from './profile'

const logos: Record<string, string> = {
  'C#': 'csharp', 'ASP.NET Core': 'dotnetcore',
  EC2: 'aws-ec2', S3: 'aws-s3', VPC: 'aws-vpc', IAM: 'aws-iam', RDS: 'aws-rds',
  CloudWatch: 'aws-cloudwatch', ELB: 'aws-elb', Docker: 'docker-icon', Terraform: 'terraform-icon',
  Git: 'git-icon', GitHub: 'github-icon', RHEL: 'redhat-icon', 'Amazon Linux': 'linux',
  Windows: 'windows11', Bash: 'bash-icon', MongoDB: 'mongodb-icon',
}
const protocols = { 'TCP/IP': Cable, DNS: Network, SSH: Terminal, 'HTTP/HTTPS': Lock, WSL: Terminal, 'Auto Scaling': Scaling }
export function Tech({ name }: { name: string }) {
  const Icon = protocols[name as keyof typeof protocols]
  const logo = logos[name] || name.toLowerCase()
  return <span className="tech">
    {Icon ? <Icon size={17}/> : <img width="19" height="19" loading="lazy" alt="" src={base + '/tech/' + logo + '.svg'} className={logo}/>}
    {name}
  </span>
}
