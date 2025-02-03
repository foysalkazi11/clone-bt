import Icon from "@atomic/atoms/Icon/Icon.component";
import { faUsers } from "@fortawesome/pro-regular-svg-icons";
import { getStraightPath, useReactFlow } from "@xyflow/react";

const CustomEdge = ({
  id,
  sourceX,
  sourceY,
  targetX,
  targetY,
  sourcePosition,
  targetPosition,
  style = {},
  data,
  isHovered,
  onClick,
  onMouseEnter,
  onMouseMove,
  onMouseLeave,
}: any) => {
  const [edgePath, edgeCenterX, edgeCenterY] = getStraightPath({
    sourceX,
    sourceY,
    targetX,
    targetY,
  });

  return (
    <>
      <path
        id={id}
        style={style}
        d={edgePath}
        markerEnd={data.markerEnd}
        onClick={(event) => onClick?.(event, id)}
        onMouseEnter={(event) => onMouseEnter?.(event, id)}
        onMouseMove={(event) => onMouseMove?.(event, id)}
        onMouseLeave={(event) => onMouseLeave?.(event, id)}
      />
      <foreignObject
        x={edgeCenterX - 16}
        y={edgeCenterY - 16}
        width={32}
        height={32}
        className="custom-edge-icon"
      >
        <Icon icon={faUsers} />
      </foreignObject>
    </>
  );
};

export default CustomEdge;
