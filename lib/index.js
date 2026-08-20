import { defineTool } from "@deepseek-ai/dsh-tools";

const name = "跑步损伤预防";
const inject = ["tools"];

async function apply(ctx, _config) {
  ctx.tools.register(defineTool({
    name: "run_prevent",
    description: "跑步损伤预防：按参数返回跑步训练方案。",
    parameters: {"issue":{"type":"string","description":"伤病（膝盖疼（跑步膝）/胫骨疼（胫骨应力）/足底疼（足底筋膜炎）/跟腱疼/髋部疼），默认膝盖疼"}},
    output: { schema: { type: "object", additionalProperties: false, properties: { output: { type: "json" } } }, render: (_a, v) => [{ type: "text", text: typeof v.output === "string" ? v.output : JSON.stringify(v.output, null, 2) }] },
    execute: async (args) => ((a) => {
  const issue = a.issue || "膝盖疼";
  const rows = {
    "膝盖疼（跑步膝）": { cause: "髂胫束紧张/股四头肌无力", prevent: "泡沫轴滚髂胫束、靠墙静蹲、强化臀肌", note: "跑步膝最常见：加强臀中肌力量" },
    "胫骨疼（胫骨应力）": { cause: "跑量突增/硬地跑/鞋太旧", prevent: "跑量+10%以内、换缓震鞋、加入力量训练", note: "持续疼需休息，警惕应力性骨折" },
    "足底疼（足底筋膜炎）": { cause: "足弓塌陷/小腿紧/鞋不合适", prevent: "踩网球放松足底、拉伸小腿、选支撑鞋", note: "晨起第一步疼是典型症状" },
    "跟腱疼": { cause: "小腿肌肉紧/突然提速", prevent: "离心训练（下台阶提踵）、拉伸小腿", note: "离心训练是跟腱康复金标准" },
    "髋部疼": { cause: "臀肌无力/跑姿问题", prevent: "臀桥/侧抬腿/髋外展训练", note: "跑者髋疼多因臀肌不参与发力" },
  };
  const r = rows[issue] || rows["膝盖疼（跑步膝）"];
  return { output: { issue, cause: r.cause, prevent: r.prevent, note: r.note + "；预防核心：跑量循序渐进+力量训练+合适跑鞋+跑后拉伸。" } };
})(args),
  }));
}

export { apply, inject, name };
