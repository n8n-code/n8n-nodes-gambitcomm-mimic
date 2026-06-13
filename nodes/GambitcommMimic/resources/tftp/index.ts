import type { INodeProperties } from 'n8n-workflow';

export const tftpDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"TFTP"
					]
				}
			},
			"options": [
				{
					"name": "Protocol Tftp Get Args",
					"value": "Protocol Tftp Get Args",
					"action": "Show the agent's TFTP argument structure",
					"description": "Agent's TFTP configuration with port,rule,prompt,paging_prompt,userdb,keymap",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/mimic/agent/{{$parameter[\"agentNum\"]}}/protocol/msg/tftp/get/args"
						}
					}
				},
				{
					"name": "Protocol Tftp Get Config",
					"value": "Protocol Tftp Get Config",
					"action": "Show the agent's TFTP configuration",
					"description": "Agent's TFTP configuration",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/mimic/agent/{{$parameter[\"agentNum\"]}}/protocol/msg/tftp/get/config"
						}
					}
				},
				{
					"name": "Protocol Tftp Get Statistics",
					"value": "Protocol Tftp Get Statistics",
					"action": "Show the agent's TFTP statistics",
					"description": "Statistics of fields indicated in the headers",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/mimic/agent/{{$parameter[\"agentNum\"]}}/protocol/msg/tftp/get/statistics"
						}
					}
				},
				{
					"name": "Protocol Tftp Get Trace",
					"value": "Protocol Tftp Get Trace",
					"action": "Show the agent's TFTP traffic tracing",
					"description": "Trace 1 means enabled, 0 means not",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/mimic/agent/{{$parameter[\"agentNum\"]}}/protocol/msg/tftp/get/trace"
						}
					}
				},
				{
					"name": "Protocol Tftp Session Read",
					"value": "Protocol Tftp Session Read",
					"action": "Create a read session to download srcfile from server",
					"description": "Session ID is returned",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/mimic/agent/{{$parameter[\"agentNum\"]}}/protocol/msg/tftp/session/read/server/{{$parameter[\"srcfile\"]}}"
						}
					}
				},
				{
					"name": "Protocol Tftp Session Write",
					"value": "Protocol Tftp Session Write",
					"action": "Create a read session to upload srcfile to server",
					"description": "Session ID is returned",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/mimic/agent/{{$parameter[\"agentNum\"]}}/protocol/msg/tftp/session/write/server/{{$parameter[\"srcfile\"]}}"
						}
					}
				},
				{
					"name": "Protocol Tftp Set Config",
					"value": "Protocol Tftp Set Config",
					"action": "Set the agent's TFTP configuration",
					"description": "Agent's TFTP configuration",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/mimic/agent/{{$parameter[\"agentNum\"]}}/protocol/msg/tftp/set/config/{{$parameter[\"argument\"]}}/{{$parameter[\"value\"]}}"
						}
					}
				},
				{
					"name": "Protocol Tftp Set Trace",
					"value": "Protocol Tftp Set Trace",
					"action": "Set the agent's TFTP traffic tracing",
					"description": "1 to enable, 0 to disable",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/mimic/agent/{{$parameter[\"agentNum\"]}}/protocol/msg/tftp/set/trace/{{$parameter[\"enableOrNot\"]}}"
						}
					}
				},
				{
					"name": "Protocol Tftp Session Get Parameter",
					"value": "Protocol Tftp Session Get Parameter",
					"action": "Show a parameter of a TFTP sesssion",
					"description": "Parameter is server , port , or dstfile",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/mimic/agent/{{$parameter[\"agentNum\"]}}/protocol/msg/tftp/{{$parameter[\"sessionID\"]}}/get/{{$parameter[\"parameter\"]}}"
						}
					}
				},
				{
					"name": "Protocol Tftp Session Set Parameter",
					"value": "Protocol Tftp Session Set Parameter",
					"action": "Set a parameter of a TFTP sesssion",
					"description": "Parameter is server , port , or dstfile",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/mimic/agent/{{$parameter[\"agentNum\"]}}/protocol/msg/tftp/{{$parameter[\"sessionID\"]}}/set/{{$parameter[\"parameter\"]}}/{{$parameter[\"value\"]}}"
						}
					}
				},
				{
					"name": "Protocol Tftp Session Start",
					"value": "Protocol Tftp Session Start",
					"action": "Start a TFTP sesssion",
					"description": "Start uploading or downloading the file",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/mimic/agent/{{$parameter[\"agentNum\"]}}/protocol/msg/tftp/{{$parameter[\"sessionID\"]}}/start"
						}
					}
				},
				{
					"name": "Protocol Tftp Session Status",
					"value": "Protocol Tftp Session Status",
					"action": "Check a TFTP sesssion's status",
					"description": "Status includes running state, bytes transfered, and time elapsed",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/mimic/agent/{{$parameter[\"agentNum\"]}}/protocol/msg/tftp/{{$parameter[\"sessionID\"]}}/status"
						}
					}
				},
				{
					"name": "Protocol Tftp Session Stop",
					"value": "Protocol Tftp Session Stop",
					"action": "Stop a TFTP sesssion",
					"description": "Stop uploading or downloading the file",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/mimic/agent/{{$parameter[\"agentNum\"]}}/protocol/msg/tftp/{{$parameter[\"sessionID\"]}}/stop"
						}
					}
				},
				{
					"name": "Protocol Tftp Get Stats Hdr",
					"value": "Protocol Tftp Get Stats Hdr",
					"action": "Show the TFTP statistics headers",
					"description": "The headers of statistics fields",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/mimic/protocol/msg/tftp/get/stats_hdr"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /mimic/agent/{agentNum}/protocol/msg/tftp/get/args",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"TFTP"
					],
					"operation": [
						"Protocol Tftp Get Args"
					]
				}
			}
		},
		{
			"displayName": "Agent Num",
			"name": "agentNum",
			"required": true,
			"description": "Agent to show the TFTP argument structure",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"TFTP"
					],
					"operation": [
						"Protocol Tftp Get Args"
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
						"TFTP"
					],
					"operation": [
						"Protocol Tftp Get Args"
					]
				}
			}
		},
		{
			"displayName": "GET /mimic/agent/{agentNum}/protocol/msg/tftp/get/config",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"TFTP"
					],
					"operation": [
						"Protocol Tftp Get Config"
					]
				}
			}
		},
		{
			"displayName": "Agent Num",
			"name": "agentNum",
			"required": true,
			"description": "Agent to show the TFTP configuration",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"TFTP"
					],
					"operation": [
						"Protocol Tftp Get Config"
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
						"TFTP"
					],
					"operation": [
						"Protocol Tftp Get Config"
					]
				}
			}
		},
		{
			"displayName": "GET /mimic/agent/{agentNum}/protocol/msg/tftp/get/statistics",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"TFTP"
					],
					"operation": [
						"Protocol Tftp Get Statistics"
					]
				}
			}
		},
		{
			"displayName": "Agent Num",
			"name": "agentNum",
			"required": true,
			"description": "Agent to show TFTP statistics",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"TFTP"
					],
					"operation": [
						"Protocol Tftp Get Statistics"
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
						"TFTP"
					],
					"operation": [
						"Protocol Tftp Get Statistics"
					]
				}
			}
		},
		{
			"displayName": "GET /mimic/agent/{agentNum}/protocol/msg/tftp/get/trace",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"TFTP"
					],
					"operation": [
						"Protocol Tftp Get Trace"
					]
				}
			}
		},
		{
			"displayName": "Agent Num",
			"name": "agentNum",
			"required": true,
			"description": "Agent to show whether TFTP tracing is enabled",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"TFTP"
					],
					"operation": [
						"Protocol Tftp Get Trace"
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
						"TFTP"
					],
					"operation": [
						"Protocol Tftp Get Trace"
					]
				}
			}
		},
		{
			"displayName": "POST /mimic/agent/{agentNum}/protocol/msg/tftp/session/read/server/{srcfile}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"TFTP"
					],
					"operation": [
						"Protocol Tftp Session Read"
					]
				}
			}
		},
		{
			"displayName": "Agent Num",
			"name": "agentNum",
			"required": true,
			"description": "Agent to show TFTP statistics",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"TFTP"
					],
					"operation": [
						"Protocol Tftp Session Read"
					]
				}
			}
		},
		{
			"displayName": "Srcfile",
			"name": "srcfile",
			"required": true,
			"description": "File name to retrieve from server",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"TFTP"
					],
					"operation": [
						"Protocol Tftp Session Read"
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
						"TFTP"
					],
					"operation": [
						"Protocol Tftp Session Read"
					]
				}
			}
		},
		{
			"displayName": "POST /mimic/agent/{agentNum}/protocol/msg/tftp/session/write/server/{srcfile}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"TFTP"
					],
					"operation": [
						"Protocol Tftp Session Write"
					]
				}
			}
		},
		{
			"displayName": "Agent Num",
			"name": "agentNum",
			"required": true,
			"description": "Agent to show TFTP statistics",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"TFTP"
					],
					"operation": [
						"Protocol Tftp Session Write"
					]
				}
			}
		},
		{
			"displayName": "Srcfile",
			"name": "srcfile",
			"required": true,
			"description": "File name to upload to server",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"TFTP"
					],
					"operation": [
						"Protocol Tftp Session Write"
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
						"TFTP"
					],
					"operation": [
						"Protocol Tftp Session Write"
					]
				}
			}
		},
		{
			"displayName": "PUT /mimic/agent/{agentNum}/protocol/msg/tftp/set/config/{argument}/{value}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"TFTP"
					],
					"operation": [
						"Protocol Tftp Set Config"
					]
				}
			}
		},
		{
			"displayName": "Agent Num",
			"name": "agentNum",
			"required": true,
			"description": "Agent to set the TFTP configuration",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"TFTP"
					],
					"operation": [
						"Protocol Tftp Set Config"
					]
				}
			}
		},
		{
			"displayName": "Argument",
			"name": "argument",
			"required": true,
			"description": "Parameter to set the TFTP configuration",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"TFTP"
					],
					"operation": [
						"Protocol Tftp Set Config"
					]
				}
			}
		},
		{
			"displayName": "Value",
			"name": "value",
			"required": true,
			"description": "Value to set the TFTP configuration",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"TFTP"
					],
					"operation": [
						"Protocol Tftp Set Config"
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
						"TFTP"
					],
					"operation": [
						"Protocol Tftp Set Config"
					]
				}
			}
		},
		{
			"displayName": "PUT /mimic/agent/{agentNum}/protocol/msg/tftp/set/trace/{enableOrNot}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"TFTP"
					],
					"operation": [
						"Protocol Tftp Set Trace"
					]
				}
			}
		},
		{
			"displayName": "Agent Num",
			"name": "agentNum",
			"required": true,
			"description": "Agent to set the TFTP tracing",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"TFTP"
					],
					"operation": [
						"Protocol Tftp Set Trace"
					]
				}
			}
		},
		{
			"displayName": "Enable Or Not",
			"name": "enableOrNot",
			"required": true,
			"description": "Value to set the TFTP tracing",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"TFTP"
					],
					"operation": [
						"Protocol Tftp Set Trace"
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
						"TFTP"
					],
					"operation": [
						"Protocol Tftp Set Trace"
					]
				}
			}
		},
		{
			"displayName": "GET /mimic/agent/{agentNum}/protocol/msg/tftp/{sessionID}/get/{parameter}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"TFTP"
					],
					"operation": [
						"Protocol Tftp Session Get Parameter"
					]
				}
			}
		},
		{
			"displayName": "Agent Num",
			"name": "agentNum",
			"required": true,
			"description": "Agent to show TFTP parameter",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"TFTP"
					],
					"operation": [
						"Protocol Tftp Session Get Parameter"
					]
				}
			}
		},
		{
			"displayName": "Session ID",
			"name": "sessionID",
			"required": true,
			"description": "SessionID",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"TFTP"
					],
					"operation": [
						"Protocol Tftp Session Get Parameter"
					]
				}
			}
		},
		{
			"displayName": "Parameter",
			"name": "parameter",
			"required": true,
			"description": "Parameter to show",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"TFTP"
					],
					"operation": [
						"Protocol Tftp Session Get Parameter"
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
						"TFTP"
					],
					"operation": [
						"Protocol Tftp Session Get Parameter"
					]
				}
			}
		},
		{
			"displayName": "PUT /mimic/agent/{agentNum}/protocol/msg/tftp/{sessionID}/set/{parameter}/{value}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"TFTP"
					],
					"operation": [
						"Protocol Tftp Session Set Parameter"
					]
				}
			}
		},
		{
			"displayName": "Agent Num",
			"name": "agentNum",
			"required": true,
			"description": "Agent to set TFTP parameter",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"TFTP"
					],
					"operation": [
						"Protocol Tftp Session Set Parameter"
					]
				}
			}
		},
		{
			"displayName": "Session ID",
			"name": "sessionID",
			"required": true,
			"description": "SessionID",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"TFTP"
					],
					"operation": [
						"Protocol Tftp Session Set Parameter"
					]
				}
			}
		},
		{
			"displayName": "Parameter",
			"name": "parameter",
			"required": true,
			"description": "Parameter to set",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"TFTP"
					],
					"operation": [
						"Protocol Tftp Session Set Parameter"
					]
				}
			}
		},
		{
			"displayName": "Value",
			"name": "value",
			"required": true,
			"description": "Value to set",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"TFTP"
					],
					"operation": [
						"Protocol Tftp Session Set Parameter"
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
						"TFTP"
					],
					"operation": [
						"Protocol Tftp Session Set Parameter"
					]
				}
			}
		},
		{
			"displayName": "PUT /mimic/agent/{agentNum}/protocol/msg/tftp/{sessionID}/start",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"TFTP"
					],
					"operation": [
						"Protocol Tftp Session Start"
					]
				}
			}
		},
		{
			"displayName": "Agent Num",
			"name": "agentNum",
			"required": true,
			"description": "Agent to start TFTP transaction",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"TFTP"
					],
					"operation": [
						"Protocol Tftp Session Start"
					]
				}
			}
		},
		{
			"displayName": "Session ID",
			"name": "sessionID",
			"required": true,
			"description": "SessionID",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"TFTP"
					],
					"operation": [
						"Protocol Tftp Session Start"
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
						"TFTP"
					],
					"operation": [
						"Protocol Tftp Session Start"
					]
				}
			}
		},
		{
			"displayName": "GET /mimic/agent/{agentNum}/protocol/msg/tftp/{sessionID}/status",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"TFTP"
					],
					"operation": [
						"Protocol Tftp Session Status"
					]
				}
			}
		},
		{
			"displayName": "Agent Num",
			"name": "agentNum",
			"required": true,
			"description": "Agent to show TFTP transaction",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"TFTP"
					],
					"operation": [
						"Protocol Tftp Session Status"
					]
				}
			}
		},
		{
			"displayName": "Session ID",
			"name": "sessionID",
			"required": true,
			"description": "SessionID",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"TFTP"
					],
					"operation": [
						"Protocol Tftp Session Status"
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
						"TFTP"
					],
					"operation": [
						"Protocol Tftp Session Status"
					]
				}
			}
		},
		{
			"displayName": "PUT /mimic/agent/{agentNum}/protocol/msg/tftp/{sessionID}/stop",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"TFTP"
					],
					"operation": [
						"Protocol Tftp Session Stop"
					]
				}
			}
		},
		{
			"displayName": "Agent Num",
			"name": "agentNum",
			"required": true,
			"description": "Agent to stop TFTP transaction",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"TFTP"
					],
					"operation": [
						"Protocol Tftp Session Stop"
					]
				}
			}
		},
		{
			"displayName": "Session ID",
			"name": "sessionID",
			"required": true,
			"description": "SessionID",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"TFTP"
					],
					"operation": [
						"Protocol Tftp Session Stop"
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
						"TFTP"
					],
					"operation": [
						"Protocol Tftp Session Stop"
					]
				}
			}
		},
		{
			"displayName": "GET /mimic/protocol/msg/tftp/get/stats_hdr",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"TFTP"
					],
					"operation": [
						"Protocol Tftp Get Stats Hdr"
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
						"TFTP"
					],
					"operation": [
						"Protocol Tftp Get Stats Hdr"
					]
				}
			}
		},
];
