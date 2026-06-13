import type { INodeProperties } from 'n8n-workflow';

export const valuespaceDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Valuespace"
					]
				}
			},
			"options": [
				{
					"name": "Add",
					"value": "Add",
					"action": "Add an entry to a table.",
					"description": "The object needs to specify the MIB object with the INDEX clause, usually an object whose name ends with Entry.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/mimic/agent/{{$parameter[\"agentNum\"]}}/value/add/{{$parameter[\"object\"]}}/{{$parameter[\"instance\"]}}"
						}
					}
				},
				{
					"name": "Eval Value",
					"value": "Eval Value",
					"action": "Evaluate the values of the specified instance instance for each specified MIB object object and return it as it would through SNMP requests.",
					"description": "Evaluate the values of the specified instance instance for each specified MIB object object and return it as it would through SNMP requests.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/mimic/agent/{{$parameter[\"agentNum\"]}}/value/eval/{{$parameter[\"object\"]}}/{{$parameter[\"instance\"]}}"
						}
					}
				},
				{
					"name": "Get Value",
					"value": "Get Value",
					"action": "Get a variable in the Value Space.",
					"description": "Get a variable in the Value Space.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/mimic/agent/{{$parameter[\"agentNum\"]}}/value/get/{{$parameter[\"object\"]}}/{{$parameter[\"instance\"]}}/{{$parameter[\"variable\"]}}"
						}
					}
				},
				{
					"name": "Get Info",
					"value": "Get Info",
					"action": "Return the syntactical information for the specified object, such as type, size, range, enumerations, and ACCESS.",
					"description": "Return the syntactical information for the specified object, such as type, size, range, enumerations, and ACCESS.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/mimic/agent/{{$parameter[\"agentNum\"]}}/value/info/{{$parameter[\"object\"]}}"
						}
					}
				},
				{
					"name": "Get Instances",
					"value": "Get Instances",
					"action": "Display the MIB object instances for the specified object.",
					"description": "This enables MIB browsing of the MIB on the current agent.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/mimic/agent/{{$parameter[\"agentNum\"]}}/value/instances/{{$parameter[\"object\"]}}"
						}
					}
				},
				{
					"name": "Get Objects",
					"value": "Get Objects",
					"action": "Display the MIB objects below the current position",
					"description": "This command is similar to the ls or dir operating system commands to list filesystem directories.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/mimic/agent/{{$parameter[\"agentNum\"]}}/value/list/{{$parameter[\"OID\"]}}"
						}
					}
				},
				{
					"name": "Meval Value",
					"value": "Meval Value",
					"action": "Evaluate the values of the specified instance instance for each specified MIB object object and return it as it would through SNMP requests.",
					"description": "Evaluate the values of the specified instance instance for each specified MIB object object and return it as it would through SNMP requests.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/mimic/agent/{{$parameter[\"agentNum\"]}}/value/meval/{{$parameter[\"objInsArray\"]}}"
						}
					}
				},
				{
					"name": "Mget Value",
					"value": "Mget Value",
					"action": "Get multiple variables in the Value Space.",
					"description": "This is a performance optimization of the mimic value get command, to be used when many variables are requested.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/mimic/agent/{{$parameter[\"agentNum\"]}}/value/mget/{{$parameter[\"objInsVarArray\"]}}"
						}
					}
				},
				{
					"name": "Get Mib",
					"value": "Get Mib",
					"action": "Return the MIB that defines the specified object.",
					"description": "This will only return a MIB name if the object is unmistakeably defined in a MIB.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/mimic/agent/{{$parameter[\"agentNum\"]}}/value/mib/{{$parameter[\"object\"]}}"
						}
					}
				},
				{
					"name": "Mset Value",
					"value": "Mset Value",
					"action": "Set multiple variables in the Value Space.",
					"description": "This is a performance optimization of the mimic value set command, to be used when many variables are to be set.",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/mimic/agent/{{$parameter[\"agentNum\"]}}/value/mset"
						}
					}
				},
				{
					"name": "Munset Value",
					"value": "Munset Value",
					"action": "Unset multiple variables in the Value Space",
					"description": "This is a performance optimization of the mimic value unset command, to be used when many variables are to be unset.",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/mimic/agent/{{$parameter[\"agentNum\"]}}/value/munset"
						}
					}
				},
				{
					"name": "Get Name",
					"value": "Get Name",
					"action": "Return the symbolic name of the specified object identifier.",
					"description": "Return the symbolic name of the specified object identifier.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/mimic/agent/{{$parameter[\"agentNum\"]}}/value/name/{{$parameter[\"OID\"]}}"
						}
					}
				},
				{
					"name": "Get Oid",
					"value": "Get Oid",
					"action": "Return the numeric OID of the specified object.",
					"description": "Return the numeric OID of the specified object.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/mimic/agent/{{$parameter[\"agentNum\"]}}/value/oid/{{$parameter[\"object\"]}}"
						}
					}
				},
				{
					"name": "Remove",
					"value": "Remove",
					"action": "Remove an entry from a table.",
					"description": "The object needs to specify the MIB object with the INDEX clause, usually an object whose name ends with Entry.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/mimic/agent/{{$parameter[\"agentNum\"]}}/value/remove/{{$parameter[\"object\"]}}/{{$parameter[\"instance\"]}}"
						}
					}
				},
				{
					"name": "Set Value",
					"value": "Set Value",
					"action": "Set a variable in the Value Space.",
					"description": "NOTE to set a binary string value, specify a string starting with \\\\x followed by pairs of hexadecimal digits, eg. \"\\\\x 01 23 45\". This command also assigns SNMP PDU action scripts for GET* and SET requests on a MIB object. The instance parameter must be 0. The following variables enable actions, g - The specified TCL script will be run on GET or GETNEXT requests. It has to exist under the simulation directory. s - The specified script will be run on SET requests. It has to exist under the simulation directory. This command also controls advanced trap generation functionality. The following variables control trap generation r, tu, c - These variables together represent the rate settings for the trap. r and tu is the actual per second rate and c represents the total duration in seconds for which the trap is sent. As soon as the c variable is set, the trap generation begins, for this reason it should be the last variable set for a particular trap. The following variables have to be set before setting the c variable to modify the behavior of the generated trap(s). OBJECT - An object name when used as a variable is looked up during the trap send and the value of that variable is included in the PDU. OBJECT.i - This type of variable will be used to assign an optional instance for the specified object in the traps varbind. The value of this variable identifies the index. e.g. The commands below will send ifIndex.2 with a value of 5 in the linkUp trap PDU. i - This variable is used to specify any extra version specific information to the trap generation code. Here is what it can be used to represent for various SNMP versions SNMPv1 - [community_string][,[enterprise][,agent_addr]] SNMPv2c - community_string SNMPv2 - source_party,destination_party,context SNMPv3 - user_name,context v - This variable lets the user override the version of the PDU being generated. The possible values are - \"1\", \"2c\", \"2\" and \"3\". o - This variable is used for traps that need extra variables to be added to the PDU along with the ones defined in the MIB as its variables. This lets the user force extra objects (along with instances if needed). All variables to be sent need to be assigned to the o variable. O - To omit any variables which are defined in the MIB you can use the O (capital o) variable. This needs to be set to the list of OIDs of the variable bindings in the order defined in the MIB. ip - The variable ip is used for generating the trap from the N-th IP alias address. a - This variable associates an action script to the trap or INFORM request. The action script specified in the value of this variable has to exist in the simulation directory. It will be executed before each instance of the trap is sent out. I - This optional variable controls the generation of INFORM PDUs. An INFORM is sent only if the variable is non-zero, else a TRAP is generated. R, T, E - This variable associates an action script to the INFORM request. The action script specified in the value of this variable has to exist in the simulation directory. The action script associated with the R variable will be executed on receiving a INFORM RESPONSE, the one associated with the T variable on a timeout (ie. no response), the one associated with the E variable on a report PDU. eid.IP-ADDRESS.PORT - control variable allows to configure message authoritative engine id for the destination specified by IP-ADDRESS and optionally by PORT. eb.IP-ADDRESS.PORT - control variable allows to configure message authoritative engine boots. et.IP-ADDRESS.PORT - control variable allows to configure message authoritative engine time.",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/mimic/agent/{{$parameter[\"agentNum\"]}}/value/set/{{$parameter[\"object\"]}}/{{$parameter[\"instance\"]}}/{{$parameter[\"variable\"]}}"
						}
					}
				},
				{
					"name": "Split Oid",
					"value": "Split Oid",
					"action": "Split the numerical OID into the object OID and instance OID.",
					"description": "This is useful if you have an OID which is a combination of object and instance.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/mimic/agent/{{$parameter[\"agentNum\"]}}/value/split/{{$parameter[\"OID\"]}}"
						}
					}
				},
				{
					"name": "Get State",
					"value": "Get State",
					"action": "Get the state of a MIB object object.",
					"description": "To disable traversal into a MIB object and any subtree underneath, set the state to 0, else set the state to 1.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/mimic/agent/{{$parameter[\"agentNum\"]}}/value/state/get/{{$parameter[\"object\"]}}"
						}
					}
				},
				{
					"name": "Set State",
					"value": "Set State",
					"action": "Set the state of a MIB object object",
					"description": "To disable traversal into a MIB object and any subtree underneath, set the state to 0, else set the state to 1.",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/mimic/agent/{{$parameter[\"agentNum\"]}}/value/state/set/{{$parameter[\"object\"]}}/{{$parameter[\"state\"]}}"
						}
					}
				},
				{
					"name": "Unset Value",
					"value": "Unset Value",
					"action": "Unset a variable in the Value Space in order to free its memory.",
					"description": "Only variables that have previously been set can be unset.",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/mimic/agent/{{$parameter[\"agentNum\"]}}/value/unset/{{$parameter[\"object\"]}}/{{$parameter[\"instance\"]}}/{{$parameter[\"variable\"]}}"
						}
					}
				},
				{
					"name": "Get Variables",
					"value": "Get Variables",
					"action": "Display the variables for the specified instance instance for the specified MIB object object",
					"description": "This enables variable browsing of the MIB on the current agent.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/mimic/agent/{{$parameter[\"agentNum\"]}}/value/variables/{{$parameter[\"object\"]}}/{{$parameter[\"instance\"]}}"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "POST /mimic/agent/{agentNum}/value/add/{object}/{instance}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Valuespace"
					],
					"operation": [
						"Add"
					]
				}
			}
		},
		{
			"displayName": "Agent Num",
			"name": "agentNum",
			"required": true,
			"description": "Agent of the value space",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Valuespace"
					],
					"operation": [
						"Add"
					]
				}
			}
		},
		{
			"displayName": "Object",
			"name": "object",
			"required": true,
			"description": "Object (column) of the table in the agent's value space",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Valuespace"
					],
					"operation": [
						"Add"
					]
				}
			}
		},
		{
			"displayName": "Instance",
			"name": "instance",
			"required": true,
			"description": "Object (column) of the table in the agent's value space",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Valuespace"
					],
					"operation": [
						"Add"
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
						"Valuespace"
					],
					"operation": [
						"Add"
					]
				}
			}
		},
		{
			"displayName": "GET /mimic/agent/{agentNum}/value/eval/{object}/{instance}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Valuespace"
					],
					"operation": [
						"Eval Value"
					]
				}
			}
		},
		{
			"displayName": "Agent Num",
			"name": "agentNum",
			"required": true,
			"description": "Agent of the value space",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Valuespace"
					],
					"operation": [
						"Eval Value"
					]
				}
			}
		},
		{
			"displayName": "Object",
			"name": "object",
			"required": true,
			"description": "Single instance object or object (column) of the table in the agent's value space.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Valuespace"
					],
					"operation": [
						"Eval Value"
					]
				}
			}
		},
		{
			"displayName": "Instance",
			"name": "instance",
			"required": true,
			"description": "Row of the table in the agent's value space. 0 for single instance objects",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Valuespace"
					],
					"operation": [
						"Eval Value"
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
						"Valuespace"
					],
					"operation": [
						"Eval Value"
					]
				}
			}
		},
		{
			"displayName": "GET /mimic/agent/{agentNum}/value/get/{object}/{instance}/{variable}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Valuespace"
					],
					"operation": [
						"Get Value"
					]
				}
			}
		},
		{
			"displayName": "Agent Num",
			"name": "agentNum",
			"required": true,
			"description": "Agent of the value space",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Valuespace"
					],
					"operation": [
						"Get Value"
					]
				}
			}
		},
		{
			"displayName": "Object",
			"name": "object",
			"required": true,
			"description": "Object (column) of the table in the agent's value space",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Valuespace"
					],
					"operation": [
						"Get Value"
					]
				}
			}
		},
		{
			"displayName": "Instance",
			"name": "instance",
			"required": true,
			"description": "Object (column) of the table in the agent's value space",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Valuespace"
					],
					"operation": [
						"Get Value"
					]
				}
			}
		},
		{
			"displayName": "Variable",
			"name": "variable",
			"required": true,
			"description": "Object (column) of the table in the agent's value space",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Valuespace"
					],
					"operation": [
						"Get Value"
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
						"Valuespace"
					],
					"operation": [
						"Get Value"
					]
				}
			}
		},
		{
			"displayName": "GET /mimic/agent/{agentNum}/value/info/{object}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Valuespace"
					],
					"operation": [
						"Get Info"
					]
				}
			}
		},
		{
			"displayName": "Agent Num",
			"name": "agentNum",
			"required": true,
			"description": "Agent to show the information of the object",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Valuespace"
					],
					"operation": [
						"Get Info"
					]
				}
			}
		},
		{
			"displayName": "Object",
			"name": "object",
			"required": true,
			"description": "Object",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Valuespace"
					],
					"operation": [
						"Get Info"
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
						"Valuespace"
					],
					"operation": [
						"Get Info"
					]
				}
			}
		},
		{
			"displayName": "GET /mimic/agent/{agentNum}/value/instances/{object}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Valuespace"
					],
					"operation": [
						"Get Instances"
					]
				}
			}
		},
		{
			"displayName": "Agent Num",
			"name": "agentNum",
			"required": true,
			"description": "Agent of the value space",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Valuespace"
					],
					"operation": [
						"Get Instances"
					]
				}
			}
		},
		{
			"displayName": "Object",
			"name": "object",
			"required": true,
			"description": "Object (column) of the table in the agent's value space",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Valuespace"
					],
					"operation": [
						"Get Instances"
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
						"Valuespace"
					],
					"operation": [
						"Get Instances"
					]
				}
			}
		},
		{
			"displayName": "GET /mimic/agent/{agentNum}/value/list/{OID}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Valuespace"
					],
					"operation": [
						"Get Objects"
					]
				}
			}
		},
		{
			"displayName": "Agent Num",
			"name": "agentNum",
			"required": true,
			"description": "Agent to show the OID branches",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Valuespace"
					],
					"operation": [
						"Get Objects"
					]
				}
			}
		},
		{
			"displayName": "OID",
			"name": "OID",
			"required": true,
			"description": "Current OID",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Valuespace"
					],
					"operation": [
						"Get Objects"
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
						"Valuespace"
					],
					"operation": [
						"Get Objects"
					]
				}
			}
		},
		{
			"displayName": "GET /mimic/agent/{agentNum}/value/meval/{objInsArray}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Valuespace"
					],
					"operation": [
						"Meval Value"
					]
				}
			}
		},
		{
			"displayName": "Agent Num",
			"name": "agentNum",
			"required": true,
			"description": "Agent of the value space",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Valuespace"
					],
					"operation": [
						"Meval Value"
					]
				}
			}
		},
		{
			"displayName": "Obj Ins Array",
			"name": "objInsArray",
			"required": true,
			"description": "Multiple objects or object (column) of the table in the agent's value space.",
			"default": "[\n  [\n    null\n  ]\n]",
			"type": "json",
			"displayOptions": {
				"show": {
					"resource": [
						"Valuespace"
					],
					"operation": [
						"Meval Value"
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
						"Valuespace"
					],
					"operation": [
						"Meval Value"
					]
				}
			}
		},
		{
			"displayName": "GET /mimic/agent/{agentNum}/value/mget/{objInsVarArray}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Valuespace"
					],
					"operation": [
						"Mget Value"
					]
				}
			}
		},
		{
			"displayName": "Agent Num",
			"name": "agentNum",
			"required": true,
			"description": "Agent of the value space",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Valuespace"
					],
					"operation": [
						"Mget Value"
					]
				}
			}
		},
		{
			"displayName": "Obj Ins Var Array",
			"name": "objInsVarArray",
			"required": true,
			"description": "Multiple objects or object (column) of the table in the agent's value space.",
			"default": "[\n  [\n    null\n  ]\n]",
			"type": "json",
			"displayOptions": {
				"show": {
					"resource": [
						"Valuespace"
					],
					"operation": [
						"Mget Value"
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
						"Valuespace"
					],
					"operation": [
						"Mget Value"
					]
				}
			}
		},
		{
			"displayName": "GET /mimic/agent/{agentNum}/value/mib/{object}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Valuespace"
					],
					"operation": [
						"Get Mib"
					]
				}
			}
		},
		{
			"displayName": "Agent Num",
			"name": "agentNum",
			"required": true,
			"description": "Agent to show the MIB",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Valuespace"
					],
					"operation": [
						"Get Mib"
					]
				}
			}
		},
		{
			"displayName": "Object",
			"name": "object",
			"required": true,
			"description": "Object",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Valuespace"
					],
					"operation": [
						"Get Mib"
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
						"Valuespace"
					],
					"operation": [
						"Get Mib"
					]
				}
			}
		},
		{
			"displayName": "PUT /mimic/agent/{agentNum}/value/mset",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Valuespace"
					],
					"operation": [
						"Mset Value"
					]
				}
			}
		},
		{
			"displayName": "Agent Num",
			"name": "agentNum",
			"required": true,
			"description": "Agent of the value space",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Valuespace"
					],
					"operation": [
						"Mset Value"
					]
				}
			}
		},
		{
			"displayName": "Body",
			"name": "body",
			"type": "json",
			"default": "[\n  null\n]",
			"routing": {
				"request": {
					"body": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Valuespace"
					],
					"operation": [
						"Mset Value"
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
						"Valuespace"
					],
					"operation": [
						"Mset Value"
					]
				}
			}
		},
		{
			"displayName": "PUT /mimic/agent/{agentNum}/value/munset",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Valuespace"
					],
					"operation": [
						"Munset Value"
					]
				}
			}
		},
		{
			"displayName": "Agent Num",
			"name": "agentNum",
			"required": true,
			"description": "Agent of the value space",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Valuespace"
					],
					"operation": [
						"Munset Value"
					]
				}
			}
		},
		{
			"displayName": "Body",
			"name": "body",
			"type": "json",
			"default": "[\n  null\n]",
			"routing": {
				"request": {
					"body": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Valuespace"
					],
					"operation": [
						"Munset Value"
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
						"Valuespace"
					],
					"operation": [
						"Munset Value"
					]
				}
			}
		},
		{
			"displayName": "GET /mimic/agent/{agentNum}/value/name/{OID}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Valuespace"
					],
					"operation": [
						"Get Name"
					]
				}
			}
		},
		{
			"displayName": "Agent Num",
			"name": "agentNum",
			"required": true,
			"description": "Agent to show the object",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Valuespace"
					],
					"operation": [
						"Get Name"
					]
				}
			}
		},
		{
			"displayName": "OID",
			"name": "OID",
			"required": true,
			"description": "OID",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Valuespace"
					],
					"operation": [
						"Get Name"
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
						"Valuespace"
					],
					"operation": [
						"Get Name"
					]
				}
			}
		},
		{
			"displayName": "GET /mimic/agent/{agentNum}/value/oid/{object}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Valuespace"
					],
					"operation": [
						"Get Oid"
					]
				}
			}
		},
		{
			"displayName": "Agent Num",
			"name": "agentNum",
			"required": true,
			"description": "Agent to show the OID",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Valuespace"
					],
					"operation": [
						"Get Oid"
					]
				}
			}
		},
		{
			"displayName": "Object",
			"name": "object",
			"required": true,
			"description": "Object",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Valuespace"
					],
					"operation": [
						"Get Oid"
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
						"Valuespace"
					],
					"operation": [
						"Get Oid"
					]
				}
			}
		},
		{
			"displayName": "DELETE /mimic/agent/{agentNum}/value/remove/{object}/{instance}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Valuespace"
					],
					"operation": [
						"Remove"
					]
				}
			}
		},
		{
			"displayName": "Agent Num",
			"name": "agentNum",
			"required": true,
			"description": "Agent of the value space",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Valuespace"
					],
					"operation": [
						"Remove"
					]
				}
			}
		},
		{
			"displayName": "Object",
			"name": "object",
			"required": true,
			"description": "Object (column) of the table in the agent's value space",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Valuespace"
					],
					"operation": [
						"Remove"
					]
				}
			}
		},
		{
			"displayName": "Instance",
			"name": "instance",
			"required": true,
			"description": "Object (column) of the table in the agent's value space",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Valuespace"
					],
					"operation": [
						"Remove"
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
						"Valuespace"
					],
					"operation": [
						"Remove"
					]
				}
			}
		},
		{
			"displayName": "PUT /mimic/agent/{agentNum}/value/set/{object}/{instance}/{variable}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Valuespace"
					],
					"operation": [
						"Set Value"
					]
				}
			}
		},
		{
			"displayName": "Agent Num",
			"name": "agentNum",
			"required": true,
			"description": "Agent of the value space",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Valuespace"
					],
					"operation": [
						"Set Value"
					]
				}
			}
		},
		{
			"displayName": "Object",
			"name": "object",
			"required": true,
			"description": "Single instance object or object (column) of the table in the agent's value space.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Valuespace"
					],
					"operation": [
						"Set Value"
					]
				}
			}
		},
		{
			"displayName": "Instance",
			"name": "instance",
			"required": true,
			"description": "Row of the table in the agent's value space. 0 for single instance objects",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Valuespace"
					],
					"operation": [
						"Set Value"
					]
				}
			}
		},
		{
			"displayName": "Variable",
			"name": "variable",
			"required": true,
			"description": "Variable",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Valuespace"
					],
					"operation": [
						"Set Value"
					]
				}
			}
		},
		{
			"displayName": "PUT /mimic/agent/{agentNum}/value/set/{object}/{instance}/{variable}<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Valuespace"
					],
					"operation": [
						"Set Value"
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
						"Valuespace"
					],
					"operation": [
						"Set Value"
					]
				}
			}
		},
		{
			"displayName": "GET /mimic/agent/{agentNum}/value/split/{OID}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Valuespace"
					],
					"operation": [
						"Split Oid"
					]
				}
			}
		},
		{
			"displayName": "Agent Num",
			"name": "agentNum",
			"required": true,
			"description": "Agent of the value space",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Valuespace"
					],
					"operation": [
						"Split Oid"
					]
				}
			}
		},
		{
			"displayName": "OID",
			"name": "OID",
			"required": true,
			"description": "OID",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Valuespace"
					],
					"operation": [
						"Split Oid"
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
						"Valuespace"
					],
					"operation": [
						"Split Oid"
					]
				}
			}
		},
		{
			"displayName": "GET /mimic/agent/{agentNum}/value/state/get/{object}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Valuespace"
					],
					"operation": [
						"Get State"
					]
				}
			}
		},
		{
			"displayName": "Agent Num",
			"name": "agentNum",
			"required": true,
			"description": "Agent of the value space",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Valuespace"
					],
					"operation": [
						"Get State"
					]
				}
			}
		},
		{
			"displayName": "Object",
			"name": "object",
			"required": true,
			"description": "Object",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Valuespace"
					],
					"operation": [
						"Get State"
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
						"Valuespace"
					],
					"operation": [
						"Get State"
					]
				}
			}
		},
		{
			"displayName": "PUT /mimic/agent/{agentNum}/value/state/set/{object}/{state}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Valuespace"
					],
					"operation": [
						"Set State"
					]
				}
			}
		},
		{
			"displayName": "Agent Num",
			"name": "agentNum",
			"required": true,
			"description": "Agent of the value space",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Valuespace"
					],
					"operation": [
						"Set State"
					]
				}
			}
		},
		{
			"displayName": "Object",
			"name": "object",
			"required": true,
			"description": "Object",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Valuespace"
					],
					"operation": [
						"Set State"
					]
				}
			}
		},
		{
			"displayName": "State",
			"name": "state",
			"required": true,
			"description": "State",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Valuespace"
					],
					"operation": [
						"Set State"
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
						"Valuespace"
					],
					"operation": [
						"Set State"
					]
				}
			}
		},
		{
			"displayName": "PUT /mimic/agent/{agentNum}/value/unset/{object}/{instance}/{variable}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Valuespace"
					],
					"operation": [
						"Unset Value"
					]
				}
			}
		},
		{
			"displayName": "Agent Num",
			"name": "agentNum",
			"required": true,
			"description": "Agent of the value space",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Valuespace"
					],
					"operation": [
						"Unset Value"
					]
				}
			}
		},
		{
			"displayName": "Object",
			"name": "object",
			"required": true,
			"description": "Single instance object or object (column) of the table in the agent's value space.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Valuespace"
					],
					"operation": [
						"Unset Value"
					]
				}
			}
		},
		{
			"displayName": "Instance",
			"name": "instance",
			"required": true,
			"description": "Row of the table in the agent's value space. 0 for single instance objects",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Valuespace"
					],
					"operation": [
						"Unset Value"
					]
				}
			}
		},
		{
			"displayName": "Variable",
			"name": "variable",
			"required": true,
			"description": "Variable",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Valuespace"
					],
					"operation": [
						"Unset Value"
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
						"Valuespace"
					],
					"operation": [
						"Unset Value"
					]
				}
			}
		},
		{
			"displayName": "GET /mimic/agent/{agentNum}/value/variables/{object}/{instance}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Valuespace"
					],
					"operation": [
						"Get Variables"
					]
				}
			}
		},
		{
			"displayName": "Agent Num",
			"name": "agentNum",
			"required": true,
			"description": "Agent of the value space",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Valuespace"
					],
					"operation": [
						"Get Variables"
					]
				}
			}
		},
		{
			"displayName": "Object",
			"name": "object",
			"required": true,
			"description": "Single instance object or object (column) of the table in the agent's value space.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Valuespace"
					],
					"operation": [
						"Get Variables"
					]
				}
			}
		},
		{
			"displayName": "Instance",
			"name": "instance",
			"required": true,
			"description": "Row of the table in the agent's value space. 0 for single instance objects",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Valuespace"
					],
					"operation": [
						"Get Variables"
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
						"Valuespace"
					],
					"operation": [
						"Get Variables"
					]
				}
			}
		},
];
