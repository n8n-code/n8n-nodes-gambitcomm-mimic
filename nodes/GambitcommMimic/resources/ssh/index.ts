import type { INodeProperties } from 'n8n-workflow';

export const sshDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"SSH"
					]
				}
			},
			"options": [
				{
					"name": "Protocol SSH Get Args",
					"value": "Protocol SSH Get Args",
					"action": "Show the agent's SSH argument structure",
					"description": "Agent's SSH configuration with port,rule,prompt,paging_prompt,userdb,keymap",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/mimic/agent/{{$parameter[\"agentNum\"]}}/protocol/msg/ssh/get/args"
						}
					}
				},
				{
					"name": "Protocol SSH Get Config",
					"value": "Protocol SSH Get Config",
					"action": "Show the agent's SSH configuration",
					"description": "Agent's SSH configuration with port,rule,prompt,paging_prompt,userdb,keymap",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/mimic/agent/{{$parameter[\"agentNum\"]}}/protocol/msg/ssh/get/config"
						}
					}
				},
				{
					"name": "Protocol SSH Get Statistics",
					"value": "Protocol SSH Get Statistics",
					"action": "Show the agent's SSH statistics",
					"description": "Statistics of fields indicated in the headers",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/mimic/agent/{{$parameter[\"agentNum\"]}}/protocol/msg/ssh/get/statistics"
						}
					}
				},
				{
					"name": "Protocol SSH Get Trace",
					"value": "Protocol SSH Get Trace",
					"action": "Show the agent's SSH traffic tracing",
					"description": "Trace 1 means enabled, 0 means not",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/mimic/agent/{{$parameter[\"agentNum\"]}}/protocol/msg/ssh/get/trace"
						}
					}
				},
				{
					"name": "Protocol SSH Ipalias Disable",
					"value": "Protocol SSH Ipalias Disable",
					"action": "Disable individual IP aliases on the agent and the simulator host",
					"description": "By default, the MIMIC SSH server listens on all the IP addresses (aliases) that are configured for an agent",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/mimic/agent/{{$parameter[\"agentNum\"]}}/protocol/msg/ssh/ipalias/disable/{{$parameter[\"ipaddress\"]}}/{{$parameter[\"port\"]}}"
						}
					}
				},
				{
					"name": "Protocol SSH Ipalias Enable",
					"value": "Protocol SSH Ipalias Enable",
					"action": "Enable individual IP aliases on the agent and the simulator host",
					"description": "By default, the MIMIC SSH server listens on all the IP addresses (aliases) that are configured for an agent",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/mimic/agent/{{$parameter[\"agentNum\"]}}/protocol/msg/ssh/ipalias/enable/{{$parameter[\"ipaddress\"]}}/{{$parameter[\"port\"]}}"
						}
					}
				},
				{
					"name": "Protocol SSH Ipalias Isenabled",
					"value": "Protocol SSH Ipalias Isenabled",
					"action": "Check individual IP aliases on the agent and the simulator host",
					"description": "By default, the MIMIC SSH server listens on all the IP addresses (aliases) that are configured for an agent",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/mimic/agent/{{$parameter[\"agentNum\"]}}/protocol/msg/ssh/ipalias/isenabled/{{$parameter[\"ipaddress\"]}}/{{$parameter[\"port\"]}}"
						}
					}
				},
				{
					"name": "Protocol SSH Ipalias List",
					"value": "Protocol SSH Ipalias List",
					"action": "List all IP aliases on the agent and the simulator host",
					"description": "By default, the MIMIC SSH server listens on all the IP addresses (aliases) that are configured for an agent",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/mimic/agent/{{$parameter[\"agentNum\"]}}/protocol/msg/ssh/ipalias/list"
						}
					}
				},
				{
					"name": "Protocol SSH Set Config",
					"value": "Protocol SSH Set Config",
					"action": "Set the agent's SSH configuration",
					"description": "Agent's SSH configuration with port,rule,prompt,paging_prompt,userdb,keymap",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/mimic/agent/{{$parameter[\"agentNum\"]}}/protocol/msg/ssh/set/config/{{$parameter[\"argument\"]}}/{{$parameter[\"value\"]}}"
						}
					}
				},
				{
					"name": "Protocol SSH Set Trace",
					"value": "Protocol SSH Set Trace",
					"action": "Set the agent's SSH traffic tracing",
					"description": "1 to enable, 0 to disable",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/mimic/agent/{{$parameter[\"agentNum\"]}}/protocol/msg/ssh/set/trace/{{$parameter[\"enableOrNot\"]}}"
						}
					}
				},
				{
					"name": "Protocol SSH Get Stats Hdr",
					"value": "Protocol SSH Get Stats Hdr",
					"action": "Show the SSH statistics headers",
					"description": "The headers of statistics fields",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/mimic/protocol/msg/ssh/get/stats_hdr"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /mimic/agent/{agentNum}/protocol/msg/ssh/get/args",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"SSH"
					],
					"operation": [
						"Protocol SSH Get Args"
					]
				}
			}
		},
		{
			"displayName": "Agent Num",
			"name": "agentNum",
			"required": true,
			"description": "Agent to show the SSH argument structure",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"SSH"
					],
					"operation": [
						"Protocol SSH Get Args"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_basicauth",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for basicAuth",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"SSH"
					],
					"operation": [
						"Protocol SSH Get Args"
					]
				}
			}
		},
		{
			"displayName": "GET /mimic/agent/{agentNum}/protocol/msg/ssh/get/config",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"SSH"
					],
					"operation": [
						"Protocol SSH Get Config"
					]
				}
			}
		},
		{
			"displayName": "Agent Num",
			"name": "agentNum",
			"required": true,
			"description": "Agent to show the SSH configuration",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"SSH"
					],
					"operation": [
						"Protocol SSH Get Config"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_basicauth",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for basicAuth",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"SSH"
					],
					"operation": [
						"Protocol SSH Get Config"
					]
				}
			}
		},
		{
			"displayName": "GET /mimic/agent/{agentNum}/protocol/msg/ssh/get/statistics",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"SSH"
					],
					"operation": [
						"Protocol SSH Get Statistics"
					]
				}
			}
		},
		{
			"displayName": "Agent Num",
			"name": "agentNum",
			"required": true,
			"description": "Agent to show SSH statistics",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"SSH"
					],
					"operation": [
						"Protocol SSH Get Statistics"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_basicauth",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for basicAuth",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"SSH"
					],
					"operation": [
						"Protocol SSH Get Statistics"
					]
				}
			}
		},
		{
			"displayName": "GET /mimic/agent/{agentNum}/protocol/msg/ssh/get/trace",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"SSH"
					],
					"operation": [
						"Protocol SSH Get Trace"
					]
				}
			}
		},
		{
			"displayName": "Agent Num",
			"name": "agentNum",
			"required": true,
			"description": "Agent to show whether SSH tracing is enabled",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"SSH"
					],
					"operation": [
						"Protocol SSH Get Trace"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_basicauth",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for basicAuth",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"SSH"
					],
					"operation": [
						"Protocol SSH Get Trace"
					]
				}
			}
		},
		{
			"displayName": "PUT /mimic/agent/{agentNum}/protocol/msg/ssh/ipalias/disable/{ipaddress}/{port}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"SSH"
					],
					"operation": [
						"Protocol SSH Ipalias Disable"
					]
				}
			}
		},
		{
			"displayName": "Agent Num",
			"name": "agentNum",
			"required": true,
			"description": "Agent to manipulate SSH IP alias",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"SSH"
					],
					"operation": [
						"Protocol SSH Ipalias Disable"
					]
				}
			}
		},
		{
			"displayName": "Ipaddress",
			"name": "ipaddress",
			"required": true,
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"SSH"
					],
					"operation": [
						"Protocol SSH Ipalias Disable"
					]
				}
			}
		},
		{
			"displayName": "Port",
			"name": "port",
			"required": true,
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"SSH"
					],
					"operation": [
						"Protocol SSH Ipalias Disable"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_basicauth",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for basicAuth",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"SSH"
					],
					"operation": [
						"Protocol SSH Ipalias Disable"
					]
				}
			}
		},
		{
			"displayName": "PUT /mimic/agent/{agentNum}/protocol/msg/ssh/ipalias/enable/{ipaddress}/{port}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"SSH"
					],
					"operation": [
						"Protocol SSH Ipalias Enable"
					]
				}
			}
		},
		{
			"displayName": "Agent Num",
			"name": "agentNum",
			"required": true,
			"description": "Agent to manipulate SSH IP alias",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"SSH"
					],
					"operation": [
						"Protocol SSH Ipalias Enable"
					]
				}
			}
		},
		{
			"displayName": "Ipaddress",
			"name": "ipaddress",
			"required": true,
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"SSH"
					],
					"operation": [
						"Protocol SSH Ipalias Enable"
					]
				}
			}
		},
		{
			"displayName": "Port",
			"name": "port",
			"required": true,
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"SSH"
					],
					"operation": [
						"Protocol SSH Ipalias Enable"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_basicauth",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for basicAuth",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"SSH"
					],
					"operation": [
						"Protocol SSH Ipalias Enable"
					]
				}
			}
		},
		{
			"displayName": "GET /mimic/agent/{agentNum}/protocol/msg/ssh/ipalias/isenabled/{ipaddress}/{port}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"SSH"
					],
					"operation": [
						"Protocol SSH Ipalias Isenabled"
					]
				}
			}
		},
		{
			"displayName": "Agent Num",
			"name": "agentNum",
			"required": true,
			"description": "Agent to manipulate SSH IP alias",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"SSH"
					],
					"operation": [
						"Protocol SSH Ipalias Isenabled"
					]
				}
			}
		},
		{
			"displayName": "Ipaddress",
			"name": "ipaddress",
			"required": true,
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"SSH"
					],
					"operation": [
						"Protocol SSH Ipalias Isenabled"
					]
				}
			}
		},
		{
			"displayName": "Port",
			"name": "port",
			"required": true,
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"SSH"
					],
					"operation": [
						"Protocol SSH Ipalias Isenabled"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_basicauth",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for basicAuth",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"SSH"
					],
					"operation": [
						"Protocol SSH Ipalias Isenabled"
					]
				}
			}
		},
		{
			"displayName": "GET /mimic/agent/{agentNum}/protocol/msg/ssh/ipalias/list",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"SSH"
					],
					"operation": [
						"Protocol SSH Ipalias List"
					]
				}
			}
		},
		{
			"displayName": "Agent Num",
			"name": "agentNum",
			"required": true,
			"description": "Agent to manipulate SSH IP alias",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"SSH"
					],
					"operation": [
						"Protocol SSH Ipalias List"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_basicauth",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for basicAuth",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"SSH"
					],
					"operation": [
						"Protocol SSH Ipalias List"
					]
				}
			}
		},
		{
			"displayName": "PUT /mimic/agent/{agentNum}/protocol/msg/ssh/set/config/{argument}/{value}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"SSH"
					],
					"operation": [
						"Protocol SSH Set Config"
					]
				}
			}
		},
		{
			"displayName": "Agent Num",
			"name": "agentNum",
			"required": true,
			"description": "Agent to set the SSH configuration",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"SSH"
					],
					"operation": [
						"Protocol SSH Set Config"
					]
				}
			}
		},
		{
			"displayName": "Argument",
			"name": "argument",
			"required": true,
			"description": "Parameter to set the SSH configuration",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"SSH"
					],
					"operation": [
						"Protocol SSH Set Config"
					]
				}
			}
		},
		{
			"displayName": "Value",
			"name": "value",
			"required": true,
			"description": "Value to set the SSH configuration",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"SSH"
					],
					"operation": [
						"Protocol SSH Set Config"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_basicauth",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for basicAuth",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"SSH"
					],
					"operation": [
						"Protocol SSH Set Config"
					]
				}
			}
		},
		{
			"displayName": "PUT /mimic/agent/{agentNum}/protocol/msg/ssh/set/trace/{enableOrNot}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"SSH"
					],
					"operation": [
						"Protocol SSH Set Trace"
					]
				}
			}
		},
		{
			"displayName": "Agent Num",
			"name": "agentNum",
			"required": true,
			"description": "Agent to set the SSH tracing",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"SSH"
					],
					"operation": [
						"Protocol SSH Set Trace"
					]
				}
			}
		},
		{
			"displayName": "Enable Or Not",
			"name": "enableOrNot",
			"required": true,
			"description": "Value to set the SSH tracing",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"SSH"
					],
					"operation": [
						"Protocol SSH Set Trace"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_basicauth",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for basicAuth",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"SSH"
					],
					"operation": [
						"Protocol SSH Set Trace"
					]
				}
			}
		},
		{
			"displayName": "GET /mimic/protocol/msg/ssh/get/stats_hdr",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"SSH"
					],
					"operation": [
						"Protocol SSH Get Stats Hdr"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_basicauth",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for basicAuth",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"SSH"
					],
					"operation": [
						"Protocol SSH Get Stats Hdr"
					]
				}
			}
		},
];
