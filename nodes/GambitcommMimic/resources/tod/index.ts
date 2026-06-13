import type { INodeProperties } from 'n8n-workflow';

export const todDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"TOD"
					]
				}
			},
			"options": [
				{
					"name": "Protocol Tod Get Args",
					"value": "Protocol Tod Get Args",
					"action": "Show the agent's TOD argument structure",
					"description": "Agent's TOD configuration",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/mimic/agent/{{$parameter[\"agentNum\"]}}/protocol/msg/tod/get/args"
						}
					}
				},
				{
					"name": "Protocol Tod Get Config",
					"value": "Protocol Tod Get Config",
					"action": "Show the agent's TOD configuration",
					"description": "Agent's TOD configuration",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/mimic/agent/{{$parameter[\"agentNum\"]}}/protocol/msg/tod/get/config"
						}
					}
				},
				{
					"name": "Protocol Tod Get Statistics",
					"value": "Protocol Tod Get Statistics",
					"action": "Show the agent's TOD statistics",
					"description": "Statistics of fields indicated in the headers",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/mimic/agent/{{$parameter[\"agentNum\"]}}/protocol/msg/tod/get/statistics"
						}
					}
				},
				{
					"name": "Protocol Tod Get Trace",
					"value": "Protocol Tod Get Trace",
					"action": "Show the agent's TOD traffic tracing",
					"description": "Trace 1 means enabled, 0 means not",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/mimic/agent/{{$parameter[\"agentNum\"]}}/protocol/msg/tod/get/trace"
						}
					}
				},
				{
					"name": "Protocol Tod Gettime",
					"value": "Protocol Tod Gettime",
					"action": "Retrieve TOD time",
					"description": "Retrive time from server",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/mimic/agent/{{$parameter[\"agentNum\"]}}/protocol/msg/tod/gettime/server/{{$parameter[\"serverAddr\"]}}/port/{{$parameter[\"portNum\"]}}/script/{{$parameter[\"scriptName\"]}}/timeout/{{$parameter[\"timeSec\"]}}/retries/{{$parameter[\"numRetries\"]}}"
						}
					}
				},
				{
					"name": "Protocol Tod Set Config",
					"value": "Protocol Tod Set Config",
					"action": "Set the agent's TOD configuration",
					"description": "Agent's TOD configuration with port,rule,prompt,paging_prompt,userdb,keymap",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/mimic/agent/{{$parameter[\"agentNum\"]}}/protocol/msg/tod/set/config/{{$parameter[\"argument\"]}}/{{$parameter[\"value\"]}}"
						}
					}
				},
				{
					"name": "Protocol Tod Set Trace",
					"value": "Protocol Tod Set Trace",
					"action": "Set the agent's TOD traffic tracing",
					"description": "1 to enable, 0 to disable",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/mimic/agent/{{$parameter[\"agentNum\"]}}/protocol/msg/tod/set/trace/{{$parameter[\"enableOrNot\"]}}"
						}
					}
				},
				{
					"name": "Protocol Tod Get Stats Hdr",
					"value": "Protocol Tod Get Stats Hdr",
					"action": "Show the TOD statistics headers",
					"description": "The headers of statistics fields",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/mimic/protocol/msg/tod/get/stats_hdr"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /mimic/agent/{agentNum}/protocol/msg/tod/get/args",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"TOD"
					],
					"operation": [
						"Protocol Tod Get Args"
					]
				}
			}
		},
		{
			"displayName": "Agent Num",
			"name": "agentNum",
			"required": true,
			"description": "Agent to show the TOD argument structure",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"TOD"
					],
					"operation": [
						"Protocol Tod Get Args"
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
						"TOD"
					],
					"operation": [
						"Protocol Tod Get Args"
					]
				}
			}
		},
		{
			"displayName": "GET /mimic/agent/{agentNum}/protocol/msg/tod/get/config",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"TOD"
					],
					"operation": [
						"Protocol Tod Get Config"
					]
				}
			}
		},
		{
			"displayName": "Agent Num",
			"name": "agentNum",
			"required": true,
			"description": "Agent to show the TOD configuration",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"TOD"
					],
					"operation": [
						"Protocol Tod Get Config"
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
						"TOD"
					],
					"operation": [
						"Protocol Tod Get Config"
					]
				}
			}
		},
		{
			"displayName": "GET /mimic/agent/{agentNum}/protocol/msg/tod/get/statistics",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"TOD"
					],
					"operation": [
						"Protocol Tod Get Statistics"
					]
				}
			}
		},
		{
			"displayName": "Agent Num",
			"name": "agentNum",
			"required": true,
			"description": "Agent to show TOD statistics",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"TOD"
					],
					"operation": [
						"Protocol Tod Get Statistics"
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
						"TOD"
					],
					"operation": [
						"Protocol Tod Get Statistics"
					]
				}
			}
		},
		{
			"displayName": "GET /mimic/agent/{agentNum}/protocol/msg/tod/get/trace",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"TOD"
					],
					"operation": [
						"Protocol Tod Get Trace"
					]
				}
			}
		},
		{
			"displayName": "Agent Num",
			"name": "agentNum",
			"required": true,
			"description": "Agent to show whether TOD tracing is enabled",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"TOD"
					],
					"operation": [
						"Protocol Tod Get Trace"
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
						"TOD"
					],
					"operation": [
						"Protocol Tod Get Trace"
					]
				}
			}
		},
		{
			"displayName": "GET /mimic/agent/{agentNum}/protocol/msg/tod/gettime/server/{serverAddr}/port/{portNum}/script/{scriptName}/timeout/{timeSec}/retries/{numRetries}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"TOD"
					],
					"operation": [
						"Protocol Tod Gettime"
					]
				}
			}
		},
		{
			"displayName": "Agent Num",
			"name": "agentNum",
			"required": true,
			"description": "Agent to show TOD return",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"TOD"
					],
					"operation": [
						"Protocol Tod Gettime"
					]
				}
			}
		},
		{
			"displayName": "Server Addr",
			"name": "serverAddr",
			"required": true,
			"description": "serverAddr",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"TOD"
					],
					"operation": [
						"Protocol Tod Gettime"
					]
				}
			}
		},
		{
			"displayName": "Port Num",
			"name": "portNum",
			"required": true,
			"description": "portNum",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"TOD"
					],
					"operation": [
						"Protocol Tod Gettime"
					]
				}
			}
		},
		{
			"displayName": "Script Name",
			"name": "scriptName",
			"required": true,
			"description": "scriptName",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"TOD"
					],
					"operation": [
						"Protocol Tod Gettime"
					]
				}
			}
		},
		{
			"displayName": "Time Sec",
			"name": "timeSec",
			"required": true,
			"description": "timeSec",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"TOD"
					],
					"operation": [
						"Protocol Tod Gettime"
					]
				}
			}
		},
		{
			"displayName": "Num Retries",
			"name": "numRetries",
			"required": true,
			"description": "numRetries",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"TOD"
					],
					"operation": [
						"Protocol Tod Gettime"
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
						"TOD"
					],
					"operation": [
						"Protocol Tod Gettime"
					]
				}
			}
		},
		{
			"displayName": "PUT /mimic/agent/{agentNum}/protocol/msg/tod/set/config/{argument}/{value}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"TOD"
					],
					"operation": [
						"Protocol Tod Set Config"
					]
				}
			}
		},
		{
			"displayName": "Agent Num",
			"name": "agentNum",
			"required": true,
			"description": "Agent to set the TOD configuration",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"TOD"
					],
					"operation": [
						"Protocol Tod Set Config"
					]
				}
			}
		},
		{
			"displayName": "Argument",
			"name": "argument",
			"required": true,
			"description": "Parameter to set the TOD configuration",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"TOD"
					],
					"operation": [
						"Protocol Tod Set Config"
					]
				}
			}
		},
		{
			"displayName": "Value",
			"name": "value",
			"required": true,
			"description": "Value to set the TOD configuration",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"TOD"
					],
					"operation": [
						"Protocol Tod Set Config"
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
						"TOD"
					],
					"operation": [
						"Protocol Tod Set Config"
					]
				}
			}
		},
		{
			"displayName": "PUT /mimic/agent/{agentNum}/protocol/msg/tod/set/trace/{enableOrNot}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"TOD"
					],
					"operation": [
						"Protocol Tod Set Trace"
					]
				}
			}
		},
		{
			"displayName": "Agent Num",
			"name": "agentNum",
			"required": true,
			"description": "Agent to set the TOD tracing",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"TOD"
					],
					"operation": [
						"Protocol Tod Set Trace"
					]
				}
			}
		},
		{
			"displayName": "Enable Or Not",
			"name": "enableOrNot",
			"required": true,
			"description": "Value to set the TOD tracing",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"TOD"
					],
					"operation": [
						"Protocol Tod Set Trace"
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
						"TOD"
					],
					"operation": [
						"Protocol Tod Set Trace"
					]
				}
			}
		},
		{
			"displayName": "GET /mimic/protocol/msg/tod/get/stats_hdr",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"TOD"
					],
					"operation": [
						"Protocol Tod Get Stats Hdr"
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
						"TOD"
					],
					"operation": [
						"Protocol Tod Get Stats Hdr"
					]
				}
			}
		},
];
