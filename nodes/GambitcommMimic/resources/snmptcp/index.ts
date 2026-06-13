import type { INodeProperties } from 'n8n-workflow';

export const snmptcpDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"SNMPTCP"
					]
				}
			},
			"options": [
				{
					"name": "Protocol Snmptcp Get Args",
					"value": "Protocol Snmptcp Get Args",
					"action": "Show the agent's SNMPTCP argument structure",
					"description": "Agent's SNMPTCP configuration with port,rule,prompt,paging_prompt,userdb,keymap",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/mimic/agent/{{$parameter[\"agentNum\"]}}/protocol/msg/snmptcp/get/args"
						}
					}
				},
				{
					"name": "Protocol Snmptcp Get Config",
					"value": "Protocol Snmptcp Get Config",
					"action": "Show the agent's SNMPTCP configuration",
					"description": "Agent's SNMPTCP configuration with port,rule,prompt,paging_prompt,userdb,keymap",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/mimic/agent/{{$parameter[\"agentNum\"]}}/protocol/msg/snmptcp/get/config"
						}
					}
				},
				{
					"name": "Protocol Snmptcp Get Statistics",
					"value": "Protocol Snmptcp Get Statistics",
					"action": "Show the agent's SNMPTCP statistics",
					"description": "Statistics of fields indicated in the headers",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/mimic/agent/{{$parameter[\"agentNum\"]}}/protocol/msg/snmptcp/get/statistics"
						}
					}
				},
				{
					"name": "Protocol Snmptcp Get Trace",
					"value": "Protocol Snmptcp Get Trace",
					"action": "Show the agent's SNMPTCP traffic tracing",
					"description": "Trace 1 means enabled, 0 means not",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/mimic/agent/{{$parameter[\"agentNum\"]}}/protocol/msg/snmptcp/get/trace"
						}
					}
				},
				{
					"name": "Protocol Snmptcp Ipalias Disable",
					"value": "Protocol Snmptcp Ipalias Disable",
					"action": "Disable individual IP aliases on the agent and the simulator host",
					"description": "By default, the MIMIC SNMPTCP server listens on all the IP addresses (aliases) that are configured for an agent",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/mimic/agent/{{$parameter[\"agentNum\"]}}/protocol/msg/snmptcp/ipalias/disable/{{$parameter[\"ipaddress\"]}}/{{$parameter[\"port\"]}}"
						}
					}
				},
				{
					"name": "Protocol Snmptcp Ipalias Enable",
					"value": "Protocol Snmptcp Ipalias Enable",
					"action": "Enable individual IP aliases on the agent and the simulator host",
					"description": "By default, the MIMIC SNMPTCP server listens on all the IP addresses (aliases) that are configured for an agent",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/mimic/agent/{{$parameter[\"agentNum\"]}}/protocol/msg/snmptcp/ipalias/enable/{{$parameter[\"ipaddress\"]}}/{{$parameter[\"port\"]}}"
						}
					}
				},
				{
					"name": "Protocol Snmptcp Ipalias Isenabled",
					"value": "Protocol Snmptcp Ipalias Isenabled",
					"action": "Check individual IP aliases on the agent and the simulator host",
					"description": "By default, the MIMIC SNMPTCP server listens on all the IP addresses (aliases) that are configured for an agent",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/mimic/agent/{{$parameter[\"agentNum\"]}}/protocol/msg/snmptcp/ipalias/isenabled/{{$parameter[\"ipaddress\"]}}/{{$parameter[\"port\"]}}"
						}
					}
				},
				{
					"name": "Protocol Snmptcp Ipalias List",
					"value": "Protocol Snmptcp Ipalias List",
					"action": "List all IP aliases on the agent and the simulator host",
					"description": "By default, the MIMIC SNMPTCP server listens on all the IP addresses (aliases) that are configured for an agent",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/mimic/agent/{{$parameter[\"agentNum\"]}}/protocol/msg/snmptcp/ipalias/list"
						}
					}
				},
				{
					"name": "Protocol Snmptcp Set Config",
					"value": "Protocol Snmptcp Set Config",
					"action": "Set the agent's SNMPTCP configuration",
					"description": "Agent's SNMPTCP configuration with port,rule,prompt,paging_prompt,userdb,keymap",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/mimic/agent/{{$parameter[\"agentNum\"]}}/protocol/msg/snmptcp/set/config/{{$parameter[\"argument\"]}}/{{$parameter[\"value\"]}}"
						}
					}
				},
				{
					"name": "Protocol Snmptcp Set Trace",
					"value": "Protocol Snmptcp Set Trace",
					"action": "Set the agent's SNMPTCP traffic tracing",
					"description": "1 to enable, 0 to disable",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/mimic/agent/{{$parameter[\"agentNum\"]}}/protocol/msg/snmptcp/set/trace/{{$parameter[\"enableOrNot\"]}}"
						}
					}
				},
				{
					"name": "Protocol Snmptcp Get Stats Hdr",
					"value": "Protocol Snmptcp Get Stats Hdr",
					"action": "Show the SNMPTCP statistics headers",
					"description": "The headers of statistics fields",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/mimic/protocol/msg/snmptcp/get/stats_hdr"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /mimic/agent/{agentNum}/protocol/msg/snmptcp/get/args",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"SNMPTCP"
					],
					"operation": [
						"Protocol Snmptcp Get Args"
					]
				}
			}
		},
		{
			"displayName": "Agent Num",
			"name": "agentNum",
			"required": true,
			"description": "Agent to show the SNMPTCP argument structure",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"SNMPTCP"
					],
					"operation": [
						"Protocol Snmptcp Get Args"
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
						"SNMPTCP"
					],
					"operation": [
						"Protocol Snmptcp Get Args"
					]
				}
			}
		},
		{
			"displayName": "GET /mimic/agent/{agentNum}/protocol/msg/snmptcp/get/config",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"SNMPTCP"
					],
					"operation": [
						"Protocol Snmptcp Get Config"
					]
				}
			}
		},
		{
			"displayName": "Agent Num",
			"name": "agentNum",
			"required": true,
			"description": "Agent to show the SNMPTCP configuration",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"SNMPTCP"
					],
					"operation": [
						"Protocol Snmptcp Get Config"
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
						"SNMPTCP"
					],
					"operation": [
						"Protocol Snmptcp Get Config"
					]
				}
			}
		},
		{
			"displayName": "GET /mimic/agent/{agentNum}/protocol/msg/snmptcp/get/statistics",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"SNMPTCP"
					],
					"operation": [
						"Protocol Snmptcp Get Statistics"
					]
				}
			}
		},
		{
			"displayName": "Agent Num",
			"name": "agentNum",
			"required": true,
			"description": "Agent to show SNMPTCP statistics",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"SNMPTCP"
					],
					"operation": [
						"Protocol Snmptcp Get Statistics"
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
						"SNMPTCP"
					],
					"operation": [
						"Protocol Snmptcp Get Statistics"
					]
				}
			}
		},
		{
			"displayName": "GET /mimic/agent/{agentNum}/protocol/msg/snmptcp/get/trace",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"SNMPTCP"
					],
					"operation": [
						"Protocol Snmptcp Get Trace"
					]
				}
			}
		},
		{
			"displayName": "Agent Num",
			"name": "agentNum",
			"required": true,
			"description": "Agent to show whether SNMPTCP tracing is enabled",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"SNMPTCP"
					],
					"operation": [
						"Protocol Snmptcp Get Trace"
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
						"SNMPTCP"
					],
					"operation": [
						"Protocol Snmptcp Get Trace"
					]
				}
			}
		},
		{
			"displayName": "PUT /mimic/agent/{agentNum}/protocol/msg/snmptcp/ipalias/disable/{ipaddress}/{port}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"SNMPTCP"
					],
					"operation": [
						"Protocol Snmptcp Ipalias Disable"
					]
				}
			}
		},
		{
			"displayName": "Agent Num",
			"name": "agentNum",
			"required": true,
			"description": "Agent to manipulate SNMPTCP IP alias",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"SNMPTCP"
					],
					"operation": [
						"Protocol Snmptcp Ipalias Disable"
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
						"SNMPTCP"
					],
					"operation": [
						"Protocol Snmptcp Ipalias Disable"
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
						"SNMPTCP"
					],
					"operation": [
						"Protocol Snmptcp Ipalias Disable"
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
						"SNMPTCP"
					],
					"operation": [
						"Protocol Snmptcp Ipalias Disable"
					]
				}
			}
		},
		{
			"displayName": "PUT /mimic/agent/{agentNum}/protocol/msg/snmptcp/ipalias/enable/{ipaddress}/{port}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"SNMPTCP"
					],
					"operation": [
						"Protocol Snmptcp Ipalias Enable"
					]
				}
			}
		},
		{
			"displayName": "Agent Num",
			"name": "agentNum",
			"required": true,
			"description": "Agent to manipulate SNMPTCP IP alias",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"SNMPTCP"
					],
					"operation": [
						"Protocol Snmptcp Ipalias Enable"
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
						"SNMPTCP"
					],
					"operation": [
						"Protocol Snmptcp Ipalias Enable"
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
						"SNMPTCP"
					],
					"operation": [
						"Protocol Snmptcp Ipalias Enable"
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
						"SNMPTCP"
					],
					"operation": [
						"Protocol Snmptcp Ipalias Enable"
					]
				}
			}
		},
		{
			"displayName": "GET /mimic/agent/{agentNum}/protocol/msg/snmptcp/ipalias/isenabled/{ipaddress}/{port}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"SNMPTCP"
					],
					"operation": [
						"Protocol Snmptcp Ipalias Isenabled"
					]
				}
			}
		},
		{
			"displayName": "Agent Num",
			"name": "agentNum",
			"required": true,
			"description": "Agent to manipulate SNMPTCP IP alias",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"SNMPTCP"
					],
					"operation": [
						"Protocol Snmptcp Ipalias Isenabled"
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
						"SNMPTCP"
					],
					"operation": [
						"Protocol Snmptcp Ipalias Isenabled"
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
						"SNMPTCP"
					],
					"operation": [
						"Protocol Snmptcp Ipalias Isenabled"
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
						"SNMPTCP"
					],
					"operation": [
						"Protocol Snmptcp Ipalias Isenabled"
					]
				}
			}
		},
		{
			"displayName": "GET /mimic/agent/{agentNum}/protocol/msg/snmptcp/ipalias/list",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"SNMPTCP"
					],
					"operation": [
						"Protocol Snmptcp Ipalias List"
					]
				}
			}
		},
		{
			"displayName": "Agent Num",
			"name": "agentNum",
			"required": true,
			"description": "Agent to manipulate SNMPTCP IP alias",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"SNMPTCP"
					],
					"operation": [
						"Protocol Snmptcp Ipalias List"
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
						"SNMPTCP"
					],
					"operation": [
						"Protocol Snmptcp Ipalias List"
					]
				}
			}
		},
		{
			"displayName": "PUT /mimic/agent/{agentNum}/protocol/msg/snmptcp/set/config/{argument}/{value}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"SNMPTCP"
					],
					"operation": [
						"Protocol Snmptcp Set Config"
					]
				}
			}
		},
		{
			"displayName": "Agent Num",
			"name": "agentNum",
			"required": true,
			"description": "Agent to set the SNMPTCP configuration",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"SNMPTCP"
					],
					"operation": [
						"Protocol Snmptcp Set Config"
					]
				}
			}
		},
		{
			"displayName": "Argument",
			"name": "argument",
			"required": true,
			"description": "Parameter to set the SNMPTCP configuration",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"SNMPTCP"
					],
					"operation": [
						"Protocol Snmptcp Set Config"
					]
				}
			}
		},
		{
			"displayName": "Value",
			"name": "value",
			"required": true,
			"description": "Value to set the SNMPTCP configuration",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"SNMPTCP"
					],
					"operation": [
						"Protocol Snmptcp Set Config"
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
						"SNMPTCP"
					],
					"operation": [
						"Protocol Snmptcp Set Config"
					]
				}
			}
		},
		{
			"displayName": "PUT /mimic/agent/{agentNum}/protocol/msg/snmptcp/set/trace/{enableOrNot}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"SNMPTCP"
					],
					"operation": [
						"Protocol Snmptcp Set Trace"
					]
				}
			}
		},
		{
			"displayName": "Agent Num",
			"name": "agentNum",
			"required": true,
			"description": "Agent to set the SNMPTCP tracing",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"SNMPTCP"
					],
					"operation": [
						"Protocol Snmptcp Set Trace"
					]
				}
			}
		},
		{
			"displayName": "Enable Or Not",
			"name": "enableOrNot",
			"required": true,
			"description": "Value to set the SNMPTCP tracing",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"SNMPTCP"
					],
					"operation": [
						"Protocol Snmptcp Set Trace"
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
						"SNMPTCP"
					],
					"operation": [
						"Protocol Snmptcp Set Trace"
					]
				}
			}
		},
		{
			"displayName": "GET /mimic/protocol/msg/snmptcp/get/stats_hdr",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"SNMPTCP"
					],
					"operation": [
						"Protocol Snmptcp Get Stats Hdr"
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
						"SNMPTCP"
					],
					"operation": [
						"Protocol Snmptcp Get Stats Hdr"
					]
				}
			}
		},
];
