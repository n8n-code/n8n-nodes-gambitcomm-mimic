import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';
import { accessDescription } from './resources/access';
import { agentDescription } from './resources/agent';
import { coapDescription } from './resources/coap';
import { dhcpDescription } from './resources/dhcp';
import { ipmiDescription } from './resources/ipmi';
import { mqttDescription } from './resources/mqtt';
import { netflowDescription } from './resources/netflow';
import { proxyDescription } from './resources/proxy';
import { sflowDescription } from './resources/sflow';
import { snmptcpDescription } from './resources/snmptcp';
import { snmPv3Description } from './resources/snm-pv-3';
import { sshDescription } from './resources/ssh';
import { syslogDescription } from './resources/syslog';
import { telnetDescription } from './resources/telnet';
import { tftpDescription } from './resources/tftp';
import { todDescription } from './resources/tod';
import { webDescription } from './resources/web';
import { valuespaceDescription } from './resources/valuespace';
import { daemonDescription } from './resources/daemon';

export class GambitcommMimic implements INodeType {
        description: INodeTypeDescription = {
                displayName: 'Gambitcomm Mimic',
                name: 'N8nDevGambitcommMimic',
                icon: { light: 'file:./gambitcomm-mimic.png', dark: 'file:./gambitcomm-mimic.dark.png' },
                group: ['input'],
                version: 1,
                subtitle: '={{\$parameter["operation"] + ": " + \$parameter["resource"]}}',
                description: 'API for MIMIC client-daemon connection.',
                defaults: { name: 'Gambitcomm Mimic' },
                usableAsTool: true,
                inputs: [NodeConnectionTypes.Main],
                outputs: [NodeConnectionTypes.Main],
                credentials: [
                        {
                                name: 'N8nDevGambitcommMimicApi',
                                required: true,
                        },
                ],
                requestDefaults: {
                        baseURL: '={{\$credentials.url}}',
                        headers: {
                                Accept: 'application/json',
                                'Content-Type': 'application/json',
                        },
                },
                properties: [
		{
			"displayName": "Resource",
			"name": "resource",
			"type": "options",
			"noDataExpression": true,
			"options": [
				{
					"name": "Access",
					"value": "Access",
					"description": ""
				},
				{
					"name": "Agent",
					"value": "Agent",
					"description": ""
				},
				{
					"name": "COAP",
					"value": "COAP",
					"description": ""
				},
				{
					"name": "DHCP",
					"value": "DHCP",
					"description": ""
				},
				{
					"name": "IPMI",
					"value": "IPMI",
					"description": ""
				},
				{
					"name": "MQTT",
					"value": "MQTT",
					"description": ""
				},
				{
					"name": "NETFLOW",
					"value": "NETFLOW",
					"description": ""
				},
				{
					"name": "PROXY",
					"value": "PROXY",
					"description": ""
				},
				{
					"name": "SFLOW",
					"value": "SFLOW",
					"description": ""
				},
				{
					"name": "SNMPTCP",
					"value": "SNMPTCP",
					"description": ""
				},
				{
					"name": "SNM Pv 3",
					"value": "SNM Pv 3",
					"description": ""
				},
				{
					"name": "SSH",
					"value": "SSH",
					"description": ""
				},
				{
					"name": "SYSLOG",
					"value": "SYSLOG",
					"description": ""
				},
				{
					"name": "TELNET",
					"value": "TELNET",
					"description": ""
				},
				{
					"name": "TFTP",
					"value": "TFTP",
					"description": ""
				},
				{
					"name": "TOD",
					"value": "TOD",
					"description": ""
				},
				{
					"name": "WEB",
					"value": "WEB",
					"description": ""
				},
				{
					"name": "Valuespace",
					"value": "Valuespace",
					"description": ""
				},
				{
					"name": "Daemon",
					"value": "Daemon",
					"description": ""
				}
			],
			"default": ""
		},
		...accessDescription,
		...agentDescription,
		...coapDescription,
		...dhcpDescription,
		...ipmiDescription,
		...mqttDescription,
		...netflowDescription,
		...proxyDescription,
		...sflowDescription,
		...snmptcpDescription,
		...snmPv3Description,
		...sshDescription,
		...syslogDescription,
		...telnetDescription,
		...tftpDescription,
		...todDescription,
		...webDescription,
		...valuespaceDescription,
		...daemonDescription
                ],
        };
}
