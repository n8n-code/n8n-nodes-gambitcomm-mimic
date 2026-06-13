import type { INodeProperties } from 'n8n-workflow';

export const proxyDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"PROXY"
					]
				}
			},
			"options": [
				{
					"name": "Protocol Proxy Get Args",
					"value": "Protocol Proxy Get Args",
					"action": "Show the agent's PROXY argument structure",
					"description": "Agent's PROXY configuration with port,rule,prompt,paging_prompt,userdb,keymap",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/mimic/agent/{{$parameter[\"agentNum\"]}}/protocol/msg/proxy/get/args"
						}
					}
				},
				{
					"name": "Protocol Proxy Get Config",
					"value": "Protocol Proxy Get Config",
					"action": "Show the agent's PROXY configuration",
					"description": "Agent's PROXY configuration with port,rule,prompt,paging_prompt,userdb,keymap",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/mimic/agent/{{$parameter[\"agentNum\"]}}/protocol/msg/proxy/get/config"
						}
					}
				},
				{
					"name": "Protocol Proxy Get Statistics",
					"value": "Protocol Proxy Get Statistics",
					"action": "Show the agent's PROXY statistics",
					"description": "Statistics of fields indicated in the headers",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/mimic/agent/{{$parameter[\"agentNum\"]}}/protocol/msg/proxy/get/statistics"
						}
					}
				},
				{
					"name": "Protocol Proxy Get Trace",
					"value": "Protocol Proxy Get Trace",
					"action": "Show the agent's PROXY traffic tracing",
					"description": "Trace 1 means enabled, 0 means not",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/mimic/agent/{{$parameter[\"agentNum\"]}}/protocol/msg/proxy/get/trace"
						}
					}
				},
				{
					"name": "Protocol Proxy Port Add",
					"value": "Protocol Proxy Port Add",
					"action": "Add individual proxy target on the agent and the simulator host",
					"description": "Additional proxy target",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/mimic/agent/{{$parameter[\"agentNum\"]}}/protocol/msg/proxy/port/add/{{$parameter[\"port\"]}}/{{$parameter[\"target\"]}}/{{$parameter[\"targetPort\"]}}"
						}
					}
				},
				{
					"name": "Protocol Proxy Port Isstarted",
					"value": "Protocol Proxy Port Isstarted",
					"action": "Check individual target",
					"description": "Check individual target",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/mimic/agent/{{$parameter[\"agentNum\"]}}/protocol/msg/proxy/port/isStarted/{{$parameter[\"port\"]}}"
						}
					}
				},
				{
					"name": "Protocol Proxy Port List",
					"value": "Protocol Proxy Port List",
					"action": "List all proxy targets",
					"description": "List all proxy targets",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/mimic/agent/{{$parameter[\"agentNum\"]}}/protocol/msg/proxy/port/list"
						}
					}
				},
				{
					"name": "Protocol Proxy Port Remove",
					"value": "Protocol Proxy Port Remove",
					"action": "Remove individual proxy target on the agent and the simulator host",
					"description": "Remove proxy target",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/mimic/agent/{{$parameter[\"agentNum\"]}}/protocol/msg/proxy/port/remove/{{$parameter[\"port\"]}}"
						}
					}
				},
				{
					"name": "Protocol Proxy Port Start",
					"value": "Protocol Proxy Port Start",
					"action": "Start additional target",
					"description": "Start additional target",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/mimic/agent/{{$parameter[\"agentNum\"]}}/protocol/msg/proxy/port/start/{{$parameter[\"port\"]}}"
						}
					}
				},
				{
					"name": "Protocol Proxy Port Stop",
					"value": "Protocol Proxy Port Stop",
					"action": "Stop additional target",
					"description": "Stop additional target",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/mimic/agent/{{$parameter[\"agentNum\"]}}/protocol/msg/proxy/port/stop/{{$parameter[\"port\"]}}"
						}
					}
				},
				{
					"name": "Protocol Proxy Set Config",
					"value": "Protocol Proxy Set Config",
					"action": "Set the agent's PROXY configuration",
					"description": "Agent's PROXY configuration with port,rule,prompt,paging_prompt,userdb,keymap",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/mimic/agent/{{$parameter[\"agentNum\"]}}/protocol/msg/proxy/set/config/{{$parameter[\"argument\"]}}/{{$parameter[\"value\"]}}"
						}
					}
				},
				{
					"name": "Protocol Proxy Set Trace",
					"value": "Protocol Proxy Set Trace",
					"action": "Set the agent's PROXY traffic tracing",
					"description": "1 to enable, 0 to disable",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/mimic/agent/{{$parameter[\"agentNum\"]}}/protocol/msg/proxy/set/trace/{{$parameter[\"enableOrNot\"]}}"
						}
					}
				},
				{
					"name": "Protocol Proxy Get Stats Hdr",
					"value": "Protocol Proxy Get Stats Hdr",
					"action": "Show the PROXY statistics headers",
					"description": "The headers of statistics fields",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/mimic/protocol/msg/proxy/get/stats_hdr"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /mimic/agent/{agentNum}/protocol/msg/proxy/get/args",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"PROXY"
					],
					"operation": [
						"Protocol Proxy Get Args"
					]
				}
			}
		},
		{
			"displayName": "Agent Num",
			"name": "agentNum",
			"required": true,
			"description": "Agent to show the PROXY argument structure",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"PROXY"
					],
					"operation": [
						"Protocol Proxy Get Args"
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
						"PROXY"
					],
					"operation": [
						"Protocol Proxy Get Args"
					]
				}
			}
		},
		{
			"displayName": "GET /mimic/agent/{agentNum}/protocol/msg/proxy/get/config",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"PROXY"
					],
					"operation": [
						"Protocol Proxy Get Config"
					]
				}
			}
		},
		{
			"displayName": "Agent Num",
			"name": "agentNum",
			"required": true,
			"description": "Agent to show the PROXY configuration",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"PROXY"
					],
					"operation": [
						"Protocol Proxy Get Config"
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
						"PROXY"
					],
					"operation": [
						"Protocol Proxy Get Config"
					]
				}
			}
		},
		{
			"displayName": "GET /mimic/agent/{agentNum}/protocol/msg/proxy/get/statistics",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"PROXY"
					],
					"operation": [
						"Protocol Proxy Get Statistics"
					]
				}
			}
		},
		{
			"displayName": "Agent Num",
			"name": "agentNum",
			"required": true,
			"description": "Agent to show PROXY statistics",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"PROXY"
					],
					"operation": [
						"Protocol Proxy Get Statistics"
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
						"PROXY"
					],
					"operation": [
						"Protocol Proxy Get Statistics"
					]
				}
			}
		},
		{
			"displayName": "GET /mimic/agent/{agentNum}/protocol/msg/proxy/get/trace",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"PROXY"
					],
					"operation": [
						"Protocol Proxy Get Trace"
					]
				}
			}
		},
		{
			"displayName": "Agent Num",
			"name": "agentNum",
			"required": true,
			"description": "Agent to show whether PROXY tracing is enabled",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"PROXY"
					],
					"operation": [
						"Protocol Proxy Get Trace"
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
						"PROXY"
					],
					"operation": [
						"Protocol Proxy Get Trace"
					]
				}
			}
		},
		{
			"displayName": "POST /mimic/agent/{agentNum}/protocol/msg/proxy/port/add/{port}/{target}/{targetPort}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"PROXY"
					],
					"operation": [
						"Protocol Proxy Port Add"
					]
				}
			}
		},
		{
			"displayName": "Agent Num",
			"name": "agentNum",
			"required": true,
			"description": "Agent to manipulate PROXY target",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"PROXY"
					],
					"operation": [
						"Protocol Proxy Port Add"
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
						"PROXY"
					],
					"operation": [
						"Protocol Proxy Port Add"
					]
				}
			}
		},
		{
			"displayName": "Target",
			"name": "target",
			"required": true,
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"PROXY"
					],
					"operation": [
						"Protocol Proxy Port Add"
					]
				}
			}
		},
		{
			"displayName": "Target Port",
			"name": "targetPort",
			"required": true,
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"PROXY"
					],
					"operation": [
						"Protocol Proxy Port Add"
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
						"PROXY"
					],
					"operation": [
						"Protocol Proxy Port Add"
					]
				}
			}
		},
		{
			"displayName": "GET /mimic/agent/{agentNum}/protocol/msg/proxy/port/isStarted/{port}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"PROXY"
					],
					"operation": [
						"Protocol Proxy Port Isstarted"
					]
				}
			}
		},
		{
			"displayName": "Agent Num",
			"name": "agentNum",
			"required": true,
			"description": "Agent to manipulate PROXY target",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"PROXY"
					],
					"operation": [
						"Protocol Proxy Port Isstarted"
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
						"PROXY"
					],
					"operation": [
						"Protocol Proxy Port Isstarted"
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
						"PROXY"
					],
					"operation": [
						"Protocol Proxy Port Isstarted"
					]
				}
			}
		},
		{
			"displayName": "GET /mimic/agent/{agentNum}/protocol/msg/proxy/port/list",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"PROXY"
					],
					"operation": [
						"Protocol Proxy Port List"
					]
				}
			}
		},
		{
			"displayName": "Agent Num",
			"name": "agentNum",
			"required": true,
			"description": "Agent to manipulate PROXY target",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"PROXY"
					],
					"operation": [
						"Protocol Proxy Port List"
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
						"PROXY"
					],
					"operation": [
						"Protocol Proxy Port List"
					]
				}
			}
		},
		{
			"displayName": "DELETE /mimic/agent/{agentNum}/protocol/msg/proxy/port/remove/{port}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"PROXY"
					],
					"operation": [
						"Protocol Proxy Port Remove"
					]
				}
			}
		},
		{
			"displayName": "Agent Num",
			"name": "agentNum",
			"required": true,
			"description": "Agent to manipulate PROXY target",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"PROXY"
					],
					"operation": [
						"Protocol Proxy Port Remove"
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
						"PROXY"
					],
					"operation": [
						"Protocol Proxy Port Remove"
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
						"PROXY"
					],
					"operation": [
						"Protocol Proxy Port Remove"
					]
				}
			}
		},
		{
			"displayName": "PUT /mimic/agent/{agentNum}/protocol/msg/proxy/port/start/{port}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"PROXY"
					],
					"operation": [
						"Protocol Proxy Port Start"
					]
				}
			}
		},
		{
			"displayName": "Agent Num",
			"name": "agentNum",
			"required": true,
			"description": "Agent to manipulate PROXY target",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"PROXY"
					],
					"operation": [
						"Protocol Proxy Port Start"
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
						"PROXY"
					],
					"operation": [
						"Protocol Proxy Port Start"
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
						"PROXY"
					],
					"operation": [
						"Protocol Proxy Port Start"
					]
				}
			}
		},
		{
			"displayName": "PUT /mimic/agent/{agentNum}/protocol/msg/proxy/port/stop/{port}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"PROXY"
					],
					"operation": [
						"Protocol Proxy Port Stop"
					]
				}
			}
		},
		{
			"displayName": "Agent Num",
			"name": "agentNum",
			"required": true,
			"description": "Agent to manipulate PROXY target",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"PROXY"
					],
					"operation": [
						"Protocol Proxy Port Stop"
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
						"PROXY"
					],
					"operation": [
						"Protocol Proxy Port Stop"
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
						"PROXY"
					],
					"operation": [
						"Protocol Proxy Port Stop"
					]
				}
			}
		},
		{
			"displayName": "PUT /mimic/agent/{agentNum}/protocol/msg/proxy/set/config/{argument}/{value}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"PROXY"
					],
					"operation": [
						"Protocol Proxy Set Config"
					]
				}
			}
		},
		{
			"displayName": "Agent Num",
			"name": "agentNum",
			"required": true,
			"description": "Agent to set the PROXY configuration",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"PROXY"
					],
					"operation": [
						"Protocol Proxy Set Config"
					]
				}
			}
		},
		{
			"displayName": "Argument",
			"name": "argument",
			"required": true,
			"description": "Parameter to set the PROXY configuration",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"PROXY"
					],
					"operation": [
						"Protocol Proxy Set Config"
					]
				}
			}
		},
		{
			"displayName": "Value",
			"name": "value",
			"required": true,
			"description": "Value to set the PROXY configuration",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"PROXY"
					],
					"operation": [
						"Protocol Proxy Set Config"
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
						"PROXY"
					],
					"operation": [
						"Protocol Proxy Set Config"
					]
				}
			}
		},
		{
			"displayName": "PUT /mimic/agent/{agentNum}/protocol/msg/proxy/set/trace/{enableOrNot}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"PROXY"
					],
					"operation": [
						"Protocol Proxy Set Trace"
					]
				}
			}
		},
		{
			"displayName": "Agent Num",
			"name": "agentNum",
			"required": true,
			"description": "Agent to set the PROXY tracing",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"PROXY"
					],
					"operation": [
						"Protocol Proxy Set Trace"
					]
				}
			}
		},
		{
			"displayName": "Enable Or Not",
			"name": "enableOrNot",
			"required": true,
			"description": "Value to set the PROXY tracing",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"PROXY"
					],
					"operation": [
						"Protocol Proxy Set Trace"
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
						"PROXY"
					],
					"operation": [
						"Protocol Proxy Set Trace"
					]
				}
			}
		},
		{
			"displayName": "GET /mimic/protocol/msg/proxy/get/stats_hdr",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"PROXY"
					],
					"operation": [
						"Protocol Proxy Get Stats Hdr"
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
						"PROXY"
					],
					"operation": [
						"Protocol Proxy Get Stats Hdr"
					]
				}
			}
		},
];
