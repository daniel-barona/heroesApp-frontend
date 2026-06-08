import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"
import { Link } from "react-router"



interface Breadcrumbs {
    label: string;
    to: string;
}

interface Props {
    currentPage: string,
    breadCrumbs?: Breadcrumbs[]
}

export const CustomBreadcrumbs = ({currentPage, breadCrumbs}: Props) => {
    return (
        <Breadcrumb className="my-5">
            <BreadcrumbList>
                    <BreadcrumbItem>
                        <BreadcrumbLink asChild>
                            <Link to="/">
                                Home
                            </Link>
                        </BreadcrumbLink>
                    </BreadcrumbItem>
                    <BreadcrumbSeparator />
                    {
                        breadCrumbs?.map(crumb => (
                            <div className="flex items-center">
                                
                                <BreadcrumbItem>
                                    <BreadcrumbLink asChild>
                                        <Link to={crumb.to}>{crumb.label}</Link>
                                    </BreadcrumbLink>
                                </BreadcrumbItem>
                            </div>
                        ))
                    }
                    <BreadcrumbItem>
                        <BreadcrumbLink>{currentPage}</BreadcrumbLink>
                    </BreadcrumbItem>
            </BreadcrumbList>
        </Breadcrumb>
    )
}
