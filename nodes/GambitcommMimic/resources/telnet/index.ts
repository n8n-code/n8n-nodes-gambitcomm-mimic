import type { INodeProperties } from 'n8n-workflow';

export const telnetDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"TELNET"
					]
				}
			},
			"options": [
				{
					"name": "Protocol Telnet Connection Logon",
					"value": "Protocol Telnet Connection Logon",
					"action": "Changes the connection's current logon.",
					"description": "Logon change allows (hidden) commands for a different access mode to run.",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/mimic/agent/{{$parameter[\"agentNum\"]}}/protocol/msg/telnet/connection/logon/{{$parameter[\"connectionID\"]}}/{{$parameter[\"user\"]}}/{{$parameter[\"password\"]}}"
						}
					}
				},
				{
					"name": "Protocol Telnet Connection Request",
					"value": "Protocol Telnet Connection Request",
					"action": "Executes the command asynchronously .",
					"description": "Equivalent of the command typed in by the user.",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/mimic/agent/{{$parameter[\"agentNum\"]}}/protocol/msg/telnet/connection/request/{{$parameter[\"connectionID\"]}}/{{$parameter[\"command\"]}}"
						}
					}
				},
				{
					"name": "Protocol Telnet Connection Signal",
					"value": "Protocol Telnet Connection Signal",
					"action": "Triggers the asynchronous signal event with the specified signal name",
					"description": "Signal name is either connect or idle",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/mimic/agent/{{$parameter[\"agentNum\"]}}/protocol/msg/telnet/connection/signal/{{$parameter[\"connectionID\"]}}/{{$parameter[\"signalName\"]}}"
						}
					}
				},
				{
					"name": "Protocol Telnet Get Args",
					"value": "Protocol Telnet Get Args",
					"action": "Show the agent's TELNET argument structure",
					"description": "Agent's TELNET configuration with port,rule,prompt,paging_prompt,userdb,keymap",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/mimic/agent/{{$parameter[\"agentNum\"]}}/protocol/msg/telnet/get/args"
						}
					}
				},
				{
					"name": "Protocol Telnet Get Config",
					"value": "Protocol Telnet Get Config",
					"action": "Show the agent's TELNET configuration",
					"description": "Agent's TELNET configuration with port,rule,prompt,paging_prompt,userdb,keymap",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/mimic/agent/{{$parameter[\"agentNum\"]}}/protocol/msg/telnet/get/config"
						}
					}
				},
				{
					"name": "Protocol Telnet Get Statistics",
					"value": "Protocol Telnet Get Statistics",
					"action": "Show the agent's TELNET statistics",
					"description": "Statistics of fields indicated in the headers",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/mimic/agent/{{$parameter[\"agentNum\"]}}/protocol/msg/telnet/get/statistics"
						}
					}
				},
				{
					"name": "Protocol Telnet Get Trace",
					"value": "Protocol Telnet Get Trace",
					"action": "Show the agent's TELNET traffic tracing",
					"description": "Trace 1 means enabled, 0 means not",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/mimic/agent/{{$parameter[\"agentNum\"]}}/protocol/msg/telnet/get/trace"
						}
					}
				},
				{
					"name": "Protocol Telnet Ipalias Disable",
					"value": "Protocol Telnet Ipalias Disable",
					"action": "Disable individual IP aliases on the agent and the simulator host",
					"description": "By default, the MIMIC TELNET server listens on all the IP addresses (aliases) that are configured for an agent",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/mimic/agent/{{$parameter[\"agentNum\"]}}/protocol/msg/telnet/ipalias/disable/{{$parameter[\"ipaddress\"]}}/{{$parameter[\"port\"]}}"
						}
					}
				},
				{
					"name": "Protocol Telnet Ipalias Enable",
					"value": "Protocol Telnet Ipalias Enable",
					"action": "Enable individual IP aliases on the agent and the simulator host",
					"description": "By default, the MIMIC TELNET server listens on all the IP addresses (aliases) that are configured for an agent",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/mimic/agent/{{$parameter[\"agentNum\"]}}/protocol/msg/telnet/ipalias/enable/{{$parameter[\"ipaddress\"]}}/{{$parameter[\"port\"]}}"
						}
					}
				},
				{
					"name": "Protocol Telnet Ipalias Isenabled",
					"value": "Protocol Telnet Ipalias Isenabled",
					"action": "Check individual IP aliases on the agent and the simulator host",
					"description": "By default, the MIMIC TELNET server listens on all the IP addresses (aliases) that are configured for an agent",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/mimic/agent/{{$parameter[\"agentNum\"]}}/protocol/msg/telnet/ipalias/isenabled/{{$parameter[\"ipaddress\"]}}/{{$parameter[\"port\"]}}"
						}
					}
				},
				{
					"name": "Protocol Telnet Ipalias List",
					"value": "Protocol Telnet Ipalias List",
					"action": "List all IP aliases on the agent and the simulator host",
					"description": "By default, the MIMIC TELNET server listens on all the IP addresses (aliases) that are configured for an agent",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/mimic/agent/{{$parameter[\"agentNum\"]}}/protocol/msg/telnet/ipalias/list"
						}
					}
				},
				{
					"name": "Protocol Telnet Server Get Connections",
					"value": "Protocol Telnet Server Get Connections",
					"action": "Show the agent's TELNET connections",
					"description": "IDs of all connected connections",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/mimic/agent/{{$parameter[\"agentNum\"]}}/protocol/msg/telnet/server/get/connections"
						}
					}
				},
				{
					"name": "Protocol Telnet Server Get Keymap",
					"value": "Protocol Telnet Server Get Keymap",
					"action": "Show the agent's TELNET keymap file name",
					"description": "Keymap file name",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/mimic/agent/{{$parameter[\"agentNum\"]}}/protocol/msg/telnet/server/get/keymap"
						}
					}
				},
				{
					"name": "Protocol Telnet Server Get Rulesdb",
					"value": "Protocol Telnet Server Get Rulesdb",
					"action": "Show the agent's TELNET rules db file name",
					"description": "Rules db file name",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/mimic/agent/{{$parameter[\"agentNum\"]}}/protocol/msg/telnet/server/get/rulesdb"
						}
					}
				},
				{
					"name": "Protocol Telnet Server Get State",
					"value": "Protocol Telnet Server Get State",
					"action": "Show the agent's TELNET server state",
					"description": "Return 1 means accepting connections, 0 not",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/mimic/agent/{{$parameter[\"agentNum\"]}}/protocol/msg/telnet/server/get/state"
						}
					}
				},
				{
					"name": "Protocol Telnet Server Get Userdb",
					"value": "Protocol Telnet Server Get Userdb",
					"action": "Show the agent's TELNET user db file name",
					"description": "User db file name",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/mimic/agent/{{$parameter[\"agentNum\"]}}/protocol/msg/telnet/server/get/userdb"
						}
					}
				},
				{
					"name": "Protocol Telnet Server Get Users",
					"value": "Protocol Telnet Server Get Users",
					"action": "Show the agent's TELNET users",
					"description": "List of users",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/mimic/agent/{{$parameter[\"agentNum\"]}}/protocol/msg/telnet/server/get/users"
						}
					}
				},
				{
					"name": "Protocol Telnet Set Config",
					"value": "Protocol Telnet Set Config",
					"action": "Set the agent's TELNET configuration",
					"description": "Agent's TELNET configuration with port,rule,prompt,paging_prompt,userdb,keymap",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/mimic/agent/{{$parameter[\"agentNum\"]}}/protocol/msg/telnet/set/config/{{$parameter[\"argument\"]}}/{{$parameter[\"value\"]}}"
						}
					}
				},
				{
					"name": "Protocol Telnet Set Trace",
					"value": "Protocol Telnet Set Trace",
					"action": "Set the agent's TELNET traffic tracing",
					"description": "1 to enable, 0 to disable",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/mimic/agent/{{$parameter[\"agentNum\"]}}/protocol/msg/telnet/set/trace/{{$parameter[\"enableOrNot\"]}}"
						}
					}
				},
				{
					"name": "Protocol Telnet Get Stats Hdr",
					"value": "Protocol Telnet Get Stats Hdr",
					"action": "Show the TELNET statistics headers",
					"description": "The headers of statistics fields",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/mimic/protocol/msg/telnet/get/stats_hdr"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "PUT /mimic/agent/{agentNum}/protocol/msg/telnet/connection/logon/{connectionID}/{user}/{password}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"TELNET"
					],
					"operation": [
						"Protocol Telnet Connection Logon"
					]
				}
			}
		},
		{
			"displayName": "Agent Num",
			"name": "agentNum",
			"required": true,
			"description": "Agent to manipulate TELNET connection",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"TELNET"
					],
					"operation": [
						"Protocol Telnet Connection Logon"
					]
				}
			}
		},
		{
			"displayName": "Connection ID",
			"name": "connectionID",
			"required": true,
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"TELNET"
					],
					"operation": [
						"Protocol Telnet Connection Logon"
					]
				}
			}
		},
		{
			"displayName": "User",
			"name": "user",
			"required": true,
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"TELNET"
					],
					"operation": [
						"Protocol Telnet Connection Logon"
					]
				}
			}
		},
		{
			"displayName": "Password",
			"name": "password",
			"required": true,
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"TELNET"
					],
					"operation": [
						"Protocol Telnet Connection Logon"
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
						"TELNET"
					],
					"operation": [
						"Protocol Telnet Connection Logon"
					]
				}
			}
		},
		{
			"displayName": "PUT /mimic/agent/{agentNum}/protocol/msg/telnet/connection/request/{connectionID}/{command}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"TELNET"
					],
					"operation": [
						"Protocol Telnet Connection Request"
					]
				}
			}
		},
		{
			"displayName": "Agent Num",
			"name": "agentNum",
			"required": true,
			"description": "Agent to manipulate TELNET connection",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"TELNET"
					],
					"operation": [
						"Protocol Telnet Connection Request"
					]
				}
			}
		},
		{
			"displayName": "Connection ID",
			"name": "connectionID",
			"required": true,
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"TELNET"
					],
					"operation": [
						"Protocol Telnet Connection Request"
					]
				}
			}
		},
		{
			"displayName": "Command",
			"name": "command",
			"required": true,
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"TELNET"
					],
					"operation": [
						"Protocol Telnet Connection Request"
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
						"TELNET"
					],
					"operation": [
						"Protocol Telnet Connection Request"
					]
				}
			}
		},
		{
			"displayName": "PUT /mimic/agent/{agentNum}/protocol/msg/telnet/connection/signal/{connectionID}/{signalName}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"TELNET"
					],
					"operation": [
						"Protocol Telnet Connection Signal"
					]
				}
			}
		},
		{
			"displayName": "Agent Num",
			"name": "agentNum",
			"required": true,
			"description": "Agent to manipulate TELNET connection",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"TELNET"
					],
					"operation": [
						"Protocol Telnet Connection Signal"
					]
				}
			}
		},
		{
			"displayName": "Connection ID",
			"name": "connectionID",
			"required": true,
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"TELNET"
					],
					"operation": [
						"Protocol Telnet Connection Signal"
					]
				}
			}
		},
		{
			"displayName": "Signal Name",
			"name": "signalName",
			"required": true,
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"TELNET"
					],
					"operation": [
						"Protocol Telnet Connection Signal"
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
						"TELNET"
					],
					"operation": [
						"Protocol Telnet Connection Signal"
					]
				}
			}
		},
		{
			"displayName": "GET /mimic/agent/{agentNum}/protocol/msg/telnet/get/args",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"TELNET"
					],
					"operation": [
						"Protocol Telnet Get Args"
					]
				}
			}
		},
		{
			"displayName": "Agent Num",
			"name": "agentNum",
			"required": true,
			"description": "Agent to show the TELNET argument structure",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"TELNET"
					],
					"operation": [
						"Protocol Telnet Get Args"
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
						"TELNET"
					],
					"operation": [
						"Protocol Telnet Get Args"
					]
				}
			}
		},
		{
			"displayName": "GET /mimic/agent/{agentNum}/protocol/msg/telnet/get/config",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"TELNET"
					],
					"operation": [
						"Protocol Telnet Get Config"
					]
				}
			}
		},
		{
			"displayName": "Agent Num",
			"name": "agentNum",
			"required": true,
			"description": "Agent to show the TELNET configuration",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"TELNET"
					],
					"operation": [
						"Protocol Telnet Get Config"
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
						"TELNET"
					],
					"operation": [
						"Protocol Telnet Get Config"
					]
				}
			}
		},
		{
			"displayName": "GET /mimic/agent/{agentNum}/protocol/msg/telnet/get/statistics",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"TELNET"
					],
					"operation": [
						"Protocol Telnet Get Statistics"
					]
				}
			}
		},
		{
			"displayName": "Agent Num",
			"name": "agentNum",
			"required": true,
			"description": "Agent to show TELNET statistics",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"TELNET"
					],
					"operation": [
						"Protocol Telnet Get Statistics"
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
						"TELNET"
					],
					"operation": [
						"Protocol Telnet Get Statistics"
					]
				}
			}
		},
		{
			"displayName": "GET /mimic/agent/{agentNum}/protocol/msg/telnet/get/trace",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"TELNET"
					],
					"operation": [
						"Protocol Telnet Get Trace"
					]
				}
			}
		},
		{
			"displayName": "Agent Num",
			"name": "agentNum",
			"required": true,
			"description": "Agent to show whether TELNET tracing is enabled",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"TELNET"
					],
					"operation": [
						"Protocol Telnet Get Trace"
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
						"TELNET"
					],
					"operation": [
						"Protocol Telnet Get Trace"
					]
				}
			}
		},
		{
			"displayName": "PUT /mimic/agent/{agentNum}/protocol/msg/telnet/ipalias/disable/{ipaddress}/{port}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"TELNET"
					],
					"operation": [
						"Protocol Telnet Ipalias Disable"
					]
				}
			}
		},
		{
			"displayName": "Agent Num",
			"name": "agentNum",
			"required": true,
			"description": "Agent to manipulate TELNET IP alias",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"TELNET"
					],
					"operation": [
						"Protocol Telnet Ipalias Disable"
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
						"TELNET"
					],
					"operation": [
						"Protocol Telnet Ipalias Disable"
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
						"TELNET"
					],
					"operation": [
						"Protocol Telnet Ipalias Disable"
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
						"TELNET"
					],
					"operation": [
						"Protocol Telnet Ipalias Disable"
					]
				}
			}
		},
		{
			"displayName": "PUT /mimic/agent/{agentNum}/protocol/msg/telnet/ipalias/enable/{ipaddress}/{port}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"TELNET"
					],
					"operation": [
						"Protocol Telnet Ipalias Enable"
					]
				}
			}
		},
		{
			"displayName": "Agent Num",
			"name": "agentNum",
			"required": true,
			"description": "Agent to manipulate TELNET IP alias",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"TELNET"
					],
					"operation": [
						"Protocol Telnet Ipalias Enable"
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
						"TELNET"
					],
					"operation": [
						"Protocol Telnet Ipalias Enable"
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
						"TELNET"
					],
					"operation": [
						"Protocol Telnet Ipalias Enable"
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
						"TELNET"
					],
					"operation": [
						"Protocol Telnet Ipalias Enable"
					]
				}
			}
		},
		{
			"displayName": "GET /mimic/agent/{agentNum}/protocol/msg/telnet/ipalias/isenabled/{ipaddress}/{port}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"TELNET"
					],
					"operation": [
						"Protocol Telnet Ipalias Isenabled"
					]
				}
			}
		},
		{
			"displayName": "Agent Num",
			"name": "agentNum",
			"required": true,
			"description": "Agent to manipulate TELNET IP alias",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"TELNET"
					],
					"operation": [
						"Protocol Telnet Ipalias Isenabled"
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
						"TELNET"
					],
					"operation": [
						"Protocol Telnet Ipalias Isenabled"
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
						"TELNET"
					],
					"operation": [
						"Protocol Telnet Ipalias Isenabled"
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
						"TELNET"
					],
					"operation": [
						"Protocol Telnet Ipalias Isenabled"
					]
				}
			}
		},
		{
			"displayName": "GET /mimic/agent/{agentNum}/protocol/msg/telnet/ipalias/list",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"TELNET"
					],
					"operation": [
						"Protocol Telnet Ipalias List"
					]
				}
			}
		},
		{
			"displayName": "Agent Num",
			"name": "agentNum",
			"required": true,
			"description": "Agent to manipulate TELNET IP alias",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"TELNET"
					],
					"operation": [
						"Protocol Telnet Ipalias List"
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
						"TELNET"
					],
					"operation": [
						"Protocol Telnet Ipalias List"
					]
				}
			}
		},
		{
			"displayName": "GET /mimic/agent/{agentNum}/protocol/msg/telnet/server/get/connections",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"TELNET"
					],
					"operation": [
						"Protocol Telnet Server Get Connections"
					]
				}
			}
		},
		{
			"displayName": "Agent Num",
			"name": "agentNum",
			"required": true,
			"description": "Agent to show TELNET configuration",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"TELNET"
					],
					"operation": [
						"Protocol Telnet Server Get Connections"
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
						"TELNET"
					],
					"operation": [
						"Protocol Telnet Server Get Connections"
					]
				}
			}
		},
		{
			"displayName": "GET /mimic/agent/{agentNum}/protocol/msg/telnet/server/get/keymap",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"TELNET"
					],
					"operation": [
						"Protocol Telnet Server Get Keymap"
					]
				}
			}
		},
		{
			"displayName": "Agent Num",
			"name": "agentNum",
			"required": true,
			"description": "Agent to show TELNET statistics",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"TELNET"
					],
					"operation": [
						"Protocol Telnet Server Get Keymap"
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
						"TELNET"
					],
					"operation": [
						"Protocol Telnet Server Get Keymap"
					]
				}
			}
		},
		{
			"displayName": "GET /mimic/agent/{agentNum}/protocol/msg/telnet/server/get/rulesdb",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"TELNET"
					],
					"operation": [
						"Protocol Telnet Server Get Rulesdb"
					]
				}
			}
		},
		{
			"displayName": "Agent Num",
			"name": "agentNum",
			"required": true,
			"description": "Agent to show TELNET statistics",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"TELNET"
					],
					"operation": [
						"Protocol Telnet Server Get Rulesdb"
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
						"TELNET"
					],
					"operation": [
						"Protocol Telnet Server Get Rulesdb"
					]
				}
			}
		},
		{
			"displayName": "GET /mimic/agent/{agentNum}/protocol/msg/telnet/server/get/state",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"TELNET"
					],
					"operation": [
						"Protocol Telnet Server Get State"
					]
				}
			}
		},
		{
			"displayName": "Agent Num",
			"name": "agentNum",
			"required": true,
			"description": "Agent to show TELNET statistics",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"TELNET"
					],
					"operation": [
						"Protocol Telnet Server Get State"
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
						"TELNET"
					],
					"operation": [
						"Protocol Telnet Server Get State"
					]
				}
			}
		},
		{
			"displayName": "GET /mimic/agent/{agentNum}/protocol/msg/telnet/server/get/userdb",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"TELNET"
					],
					"operation": [
						"Protocol Telnet Server Get Userdb"
					]
				}
			}
		},
		{
			"displayName": "Agent Num",
			"name": "agentNum",
			"required": true,
			"description": "Agent to show TELNET statistics",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"TELNET"
					],
					"operation": [
						"Protocol Telnet Server Get Userdb"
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
						"TELNET"
					],
					"operation": [
						"Protocol Telnet Server Get Userdb"
					]
				}
			}
		},
		{
			"displayName": "GET /mimic/agent/{agentNum}/protocol/msg/telnet/server/get/users",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"TELNET"
					],
					"operation": [
						"Protocol Telnet Server Get Users"
					]
				}
			}
		},
		{
			"displayName": "Agent Num",
			"name": "agentNum",
			"required": true,
			"description": "Agent to show TELNET configuration",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"TELNET"
					],
					"operation": [
						"Protocol Telnet Server Get Users"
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
						"TELNET"
					],
					"operation": [
						"Protocol Telnet Server Get Users"
					]
				}
			}
		},
		{
			"displayName": "PUT /mimic/agent/{agentNum}/protocol/msg/telnet/set/config/{argument}/{value}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"TELNET"
					],
					"operation": [
						"Protocol Telnet Set Config"
					]
				}
			}
		},
		{
			"displayName": "Agent Num",
			"name": "agentNum",
			"required": true,
			"description": "Agent to set the TELNET configuration",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"TELNET"
					],
					"operation": [
						"Protocol Telnet Set Config"
					]
				}
			}
		},
		{
			"displayName": "Argument",
			"name": "argument",
			"required": true,
			"description": "Parameter to set the TELNET configuration",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"TELNET"
					],
					"operation": [
						"Protocol Telnet Set Config"
					]
				}
			}
		},
		{
			"displayName": "Value",
			"name": "value",
			"required": true,
			"description": "Value to set the TELNET configuration",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"TELNET"
					],
					"operation": [
						"Protocol Telnet Set Config"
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
						"TELNET"
					],
					"operation": [
						"Protocol Telnet Set Config"
					]
				}
			}
		},
		{
			"displayName": "PUT /mimic/agent/{agentNum}/protocol/msg/telnet/set/trace/{enableOrNot}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"TELNET"
					],
					"operation": [
						"Protocol Telnet Set Trace"
					]
				}
			}
		},
		{
			"displayName": "Agent Num",
			"name": "agentNum",
			"required": true,
			"description": "Agent to set the TELNET tracing",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"TELNET"
					],
					"operation": [
						"Protocol Telnet Set Trace"
					]
				}
			}
		},
		{
			"displayName": "Enable Or Not",
			"name": "enableOrNot",
			"required": true,
			"description": "Value to set the TELNET tracing",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"TELNET"
					],
					"operation": [
						"Protocol Telnet Set Trace"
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
						"TELNET"
					],
					"operation": [
						"Protocol Telnet Set Trace"
					]
				}
			}
		},
		{
			"displayName": "GET /mimic/protocol/msg/telnet/get/stats_hdr",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"TELNET"
					],
					"operation": [
						"Protocol Telnet Get Stats Hdr"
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
						"TELNET"
					],
					"operation": [
						"Protocol Telnet Get Stats Hdr"
					]
				}
			}
		},
];
